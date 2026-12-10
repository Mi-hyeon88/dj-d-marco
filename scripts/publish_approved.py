#!/usr/bin/env python3
"""Publicar aprovados do formulário "Dedicado ao D. Marco" no data.json.

Lê a planilha de respostas (Google Sheets API, conta de serviço),
traduz automaticamente mensagem e memória para PT, EN e KR,
deixa a tradução visível na planilha para a Jamila revisar,
e publica no data.json SÓ as linhas com Status=Aprovado +
autorização marcada. Também baixa e converte as fotos/vídeos
(HEIC -> JPG).

NENHUMA credencial fica neste arquivo: tudo vem de variáveis
de ambiente, que no GitHub Actions são os Segredos do repositório:
  SPREADSHEET_ID               id da planilha de respostas
  GOOGLE_SERVICE_ACCOUNT_JSON  JSON da conta de serviço (texto)
  SHEET_TAB                    aba a ler (opcional, padrão abaixo)
  MYMEMORY_EMAIL               (opcional) e-mail para aumentar a
                               cota gratuita do MyMemory
  GOOGLE_TRANSLATE_API_KEY     (opcional, pago) chave da API
                               Google Cloud Translation; só se a
                               Jamila quiser tradução garantida

Uso local (só para teste, nunca com credencial real em arquivo):
  SPREADSHEET_ID=... GOOGLE_SERVICE_ACCOUNT_JSON='...' python3 scripts/publish_approved.py

Como funciona, em 2 fases (toda rodada, a cada 15 min):
  FASE 1 — RASCUNHO (antes de publicar, para TODAS as respostas
  novas, ainda sem Status ou Pendentes):
    A automação traduz a mensagem e o texto da memória para
    PT, EN e KR e ESCREVE a tradução na planilha, nas colunas
    "Tradução automática ..." — ao lado do texto original.
    Só preenche a célula se ela estiver vazia; nunca apaga
    nada que já esteja lá. A Jamila lê a tradução na planilha,
    e se achar estranha, corrige na coluna "Texto final ..."
    daquele idioma. A correção dela sempre vale mais que a
    tradução automática.
  FASE 2 — PUBLICAÇÃO (só Status=Aprovado):
    Para cada idioma, vale, nesta ordem: 1) "Texto final ..."
    da Jamila, 2) "Tradução automática ...", 3) o texto
    original (se for o idioma da fã) ou uma tradução feita
    na hora. Se a Jamila voltar um Aprovado para
    Pendente/Rejeitado, a entrada some do data.json na
    próxima rodada.

Tradução automática (sem Muse, sem depender de ninguém):
  É feita só por serviços gratuitos, sem chave e sem custo,
  nesta ordem, com pausas entre as tentativas:
    1) Google Translate (endpoint público, via biblioteca
       deep-translator ou chamada direta);
    2) MyMemory (serviço gratuito; com MYMEMORY_EMAIL a
       cota diária gratuita é maior);
    3) Google Cloud Translation API — SÓ se o segredo
       GOOGLE_TRANSLATE_API_KEY existir (serviço pago do
       Google; não é obrigatório).
  Os serviços gratuitos têm limite por dia e às vezes
  recusam por excesso de pedidos. Por isso a tradução
  NUNCA trava a publicação: se falhar, a célula do
  rascunho fica vazia e a próxima rodada tenta de novo;
  na publicação, o idioma que faltar usa o texto original.
  Nada fica em branco no site por causa de tradução.

Regras importantes:
- Só entram no site linhas com Status = Aprovado.
- Linhas de teste ("Teste Muse KO" e "Teste Muse EN 2") nunca
  publicam e nunca recebem rascunho de tradução.
- Entradas antigas do site (fonte "outro-formulario") NUNCA são
  apagadas nem alteradas: só as entradas do formulário atual
  (fonte "dedicado-ao-d-marco") são gerenciadas aqui.
- Links de streaming (YouTube/Apple/Spotify) NÃO são inventados:
  entram nulos e a Jamila preenche depois (o script preserva os
  links já preenchidos).
"""

import json
import os
import re
import subprocess
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
from datetime import datetime, timezone

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_JSON = os.path.join(REPO, "data.json")
FOTOS_DIR = os.path.join(REPO, "memorias", "fotos")

ABA_PADRAO = "Respostas ao formulário 1"
NOMES_TESTE = {"teste muse ko", "teste muse en 2"}
INSTAGRAMS_TESTE = {"@teste_muse_ko", "@teste_muse_en2", "teste_muse_ko", "teste_muse_en2"}
IDIOMAS = ("pt", "en", "ko")
# Nomes das colunas que a Jamila adiciona no fim da planilha.
COL_RASCUNHO_MENSAGEM = {
    "pt": "Tradução automática da mensagem (PT)",
    "en": "Tradução automática da mensagem (EN)",
    "ko": "Tradução automática da mensagem (KR)",
}
COL_RASCUNHO_MEMORIA = {
    "pt": "Tradução automática da memória (PT)",
    "en": "Tradução automática da memória (EN)",
    "ko": "Tradução automática da memória (KR)",
}
COL_FINAL_MENSAGEM = {
    "pt": "Texto final da mensagem (PT)",
    "en": "Texto final da mensagem (EN)",
    "ko": "Texto final da mensagem (KR)",
}
COL_FINAL_MEMORIA = {
    "pt": "Texto final da memória (PT)",
    "en": "Texto final da memória (EN)",
    "ko": "Texto final da memória (KR)",
}
# Nomes antigos (só português, sem o idioma entre parênteses):
# ainda valem como "Texto final" em português, para compatibilidade.
COL_FINAL_MENSAGEM_ANTIGA = "Texto final da mensagem"
COL_FINAL_MEMORIA_ANTIGA = "Texto final da memória"


def slugify(texto):
    texto = unicodedata.normalize("NFD", str(texto or ""))
    texto = "".join(c for c in texto if unicodedata.category(c) != "Mn")
    texto = texto.lower().strip()
    texto = re.sub(r"[^a-z0-9]+", "-", texto).strip("-")
    return texto or "sem-nome"


def normalizar(texto):
    return " ".join(str(texto or "").strip().lower().split())


def extrair_drive_ids(texto):
    """Tira os ids de arquivos do Drive de uma célula do Forms."""
    if not texto:
        return []
    ids = re.findall(r"[-\w]{25,}", str(texto))
    vistos = []
    for i in ids:
        if i not in vistos:
            vistos.append(i)
    return vistos


def carregar_dados_existentes():
    with open(DATA_JSON, encoding="utf-8") as f:
        return json.load(f)


def salvar_dados(dados):
    dados["atualizado_em"] = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    with open(DATA_JSON, "w", encoding="utf-8") as f:
        json.dump(dados, f, ensure_ascii=False, indent=2)


def letra_coluna(indice):
    """0 -> A, 25 -> Z, 26 -> AA..."""
    letra = ""
    n = indice + 1
    while n:
        n, resto = divmod(n - 1, 26)
        letra = chr(65 + resto) + letra
    return letra


def autorizacao_ok(texto):
    """A fã marcou a opção de autorizar (em PT, EN ou KO)?

    Vale qualquer opção de autorização marcada, exceto as
    opções de recusa ("não autorizo", "I do not authorize",
    "동의하지 않습니다" etc.).
    """
    t = normalizar(texto)
    if not t:
        return False
    recusas = ("nao autorizo", "não autorizo", "do not authorize",
               "i do not authorize", "동의하지 않")
    return not any(r in t for r in recusas)


# ---------------------------------------------------------------------------
# Tradução automática (sem Muse, sem chave obrigatória)
# ---------------------------------------------------------------------------

_cache_traducao = {}


def _eh_erro_traducao(texto):
    """Verdadeiro se o "texto" é na verdade uma mensagem de erro
    de um serviço de tradução (ex.: MyMemory devolve a frase
    "QUERY LENGTH LIMIT EXCEEDED..." como se fosse a tradução).
    Erro nunca pode virar rascunho nem ir para o site.
    """
    t = str(texto or "").upper()
    return ("QUERY LENGTH" in t or "LIMIT EXCEEDED" in t
            or t.startswith("MYMEMORY WARNING"))


def _dividir(texto, limite=450):
    """Divide um texto longo em pedaços para o tradutor.

    Limite de 450 caracteres: o MyMemory só aceita 500 por
    consulta e devolvia erro no lugar da tradução quando o
    pedaço passava disso.
    """
    if len(texto) <= limite:
        return [texto]
    pedacos, atual = [], ""
    for parte in re.split(r"(?<=[.!?\n])\s+", texto):
        if len(atual) + len(parte) + 1 > limite and atual:
            pedacos.append(atual)
            atual = parte
        else:
            atual = (atual + " " + parte).strip() if atual else parte
    if atual:
        pedacos.append(atual)
    return pedacos or [texto]


def _google_direto(texto, origem, destino):
    """Google Translate (endpoint público, sem chave)."""
    url = ("https://translate.googleapis.com/translate_a/single"
           "?client=gtx&sl={}&tl={}&dt=t&q={}").format(
        origem, destino, urllib.parse.quote(texto))
    req = urllib.request.Request(
        url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        dados = json.loads(resp.read().decode("utf-8"))
    return "".join(p[0] for p in dados[0] if p and p[0])


def _google_biblioteca(texto, origem, destino):
    """Mesmo serviço, pela biblioteca deep-translator (se instalada)."""
    from deep_translator import GoogleTranslator
    return GoogleTranslator(source=origem, target=destino).translate(texto)


try:
    import deep_translator  # noqa: F401  (só para saber se está instalada)
    _TEM_DEEP_TRANSLATOR = True
except Exception:
    _TEM_DEEP_TRANSLATOR = False


def _mymemory(texto, origem, destino):
    """MyMemory (gratuito, sem chave; e-mail opcional aumenta a cota)."""
    params = {"q": texto, "langpair": "{}|{}".format(origem, destino)}
    email = os.environ.get("MYMEMORY_EMAIL", "").strip()
    if email:
        params["de"] = email
    url = "https://api.mymemory.translated.net/get?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(url, timeout=20) as resp:
        dados = json.loads(resp.read().decode("utf-8"))
    traduzido = (dados.get("responseData") or {}).get("translatedText", "")
    if not traduzido or _eh_erro_traducao(traduzido):
        raise ValueError("MyMemory sem cota ou indisponível")
    return traduzido


def _google_cloud_pago(texto, origem, destino):
    """Google Cloud Translation API (pago; só se houver chave)."""
    chave = os.environ.get("GOOGLE_TRANSLATE_API_KEY", "").strip()
    if not chave:
        raise ValueError("sem chave do Google Cloud Translation")
    corpo = json.dumps(
        {"q": texto, "source": origem, "target": destino,
         "format": "text"}).encode("utf-8")
    url = ("https://translation.googleapis.com/language/translate/v2"
           "?key=" + urllib.parse.quote(chave))
    req = urllib.request.Request(
        url, data=corpo, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        dados = json.loads(resp.read().decode("utf-8"))
    return dados["data"]["translations"][0]["translatedText"]


def traduzir_texto(texto, origem, destino):
    """Traduz um texto; devolve "" se nenhum serviço responder.

    Nunca levanta erro e nunca trava a publicação: quem chama
    decide o que fazer quando a tradução falha (usar o original
    e tentar de novo na próxima rodada).
    """
    texto = str(texto or "").strip()
    if not texto or origem == destino:
        return texto
    chave_cache = (texto, origem, destino)
    if chave_cache in _cache_traducao:
        return _cache_traducao[chave_cache]

    resultado = ""
    # Serviços na ordem de tentativa. Serviços sem chave ou sem
    # biblioteca instalada nem entram na lista (não adianta tentar).
    provedores = [("google-direto", _google_direto, 2)]
    if _TEM_DEEP_TRANSLATOR:
        provedores.append(("google-biblioteca", _google_biblioteca, 1))
    provedores.append(("mymemory", _mymemory, 1))
    if os.environ.get("GOOGLE_TRANSLATE_API_KEY", "").strip():
        provedores.append(("google-cloud-pago", _google_cloud_pago, 1))
    for pedaco in _dividir(texto):
        traduzido = ""
        for nome, funcao, tentativas in provedores:
            for tentativa in range(tentativas):
                try:
                    traduzido = funcao(pedaco, origem, destino)
                    if traduzido and traduzido.strip() \
                            and not _eh_erro_traducao(traduzido):
                        break
                    traduzido = ""
                except Exception as e:
                    print(f"  aviso: tradução ({nome}) falhou: {e}")
                time.sleep(1 + tentativa * 2)
            if traduzido and traduzido.strip():
                break
        if not traduzido:
            print(f"  aviso: não consegui traduzir {origem}->{destino} "
                  f"nesta rodada; fica o original e tenta de novo em 15 min.")
            _cache_traducao[chave_cache] = ""
            return ""
        resultado = (resultado + " " + traduzido.strip()).strip() \
            if resultado else traduzido.strip()
    _cache_traducao[chave_cache] = resultado
    return resultado


def traduzir_tres_idiomas(texto, origem):
    """Devolve {pt, en, ko}; o idioma original é o próprio texto."""
    return {lang: (texto if lang == origem else
                   traduzir_texto(texto, origem, lang) or texto)
            for lang in IDIOMAS}


# ---------------------------------------------------------------------------
# Leitura e escrita da planilha
# ---------------------------------------------------------------------------

def ler_planilha():
    """Lê a aba de respostas e devolve (cabecalhos, linhas, drive,
    sheets, planilha_id, aba).

    A conta de serviço precisa de acesso de EDITORA na planilha
    (para escrever os rascunhos de tradução) e de LEITORA na
    pasta de uploads do Forms (para baixar as fotos).
    """
    from google.oauth2 import service_account
    from googleapiclient.discovery import build

    planilha_id = os.environ.get("SPREADSHEET_ID", "").strip()
    credenciais_json = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", "").strip()
    if not planilha_id or not credenciais_json:
        print("ERRO: faltam SPREADSHEET_ID e/ou GOOGLE_SERVICE_ACCOUNT_JSON.",
              file=sys.stderr)
        print("No GitHub, crie esses dois Segredos no repositório.", file=sys.stderr)
        sys.exit(2)

    info = json.loads(credenciais_json)
    creds = service_account.Credentials.from_service_account_info(
        info, scopes=[
            "https://www.googleapis.com/auth/spreadsheets",
            "https://www.googleapis.com/auth/drive.readonly",
        ])
    sheets = build("sheets", "v4", credentials=creds)
    drive = build("drive", "v3", credentials=creds)
    aba = os.environ.get("SHEET_TAB", ABA_PADRAO)
    resultado = sheets.spreadsheets().values().get(
        spreadsheetId=planilha_id, range=aba).execute()
    valores = resultado.get("values", [])
    if not valores:
        return [], [], drive, sheets, planilha_id, aba
    cabecalhos = [h.strip() for h in valores[0]]
    return cabecalhos, valores[1:], drive, sheets, planilha_id, aba


def _chave_cabecalho(texto):
    """Chave de comparação de cabeçalhos da planilha.

    O Forms numera as perguntas ("1. Como você gostaria...",
    "2. Deixe seu Instagram @ aqui"...) e separa os idiomas
    da 1ª coluna com "/" — o script esperava os textos sem
    o número e sem as barras, e por isso não achava nenhuma
    coluna (nome, mensagem etc.) e pulava todas as linhas.
    Aqui o número inicial e as barras são ignorados.
    """
    t = normalizar(texto).replace("/", " ")
    t = re.sub(r"^\d+\.\s*", "", t)
    # Ignora emojis (🎵, 🎧...) que o Forms põe no fim de
    # algumas perguntas; o script esperava o texto sem eles.
    t = "".join(c for c in t
                if unicodedata.category(c)[0] in "LMNP" or c == " ")
    return " ".join(t.split())


def indice_por_nome(cabecalhos, *nomes):
    for nome in nomes:
        alvo = _chave_cabecalho(nome)
        for i, h in enumerate(cabecalhos):
            if _chave_cabecalho(h) == alvo:
                return i
    return None


def mapa_colunas(cabecalhos, idioma):
    """Devolve os índices das colunas na língua da linha."""
    if idioma == "ko":
        prefixos = {
            "nome": ["게시물에 당신의 이름이 어떻게 표시되기를 원하시나요?"],
            "instagram": ["Instagram @을 여기에 남겨주세요",
                          "인스타그램 @를 남겨주세요"],
            "pais": ["어느 나라 출신이신가요?",
                     "어느 나라에서 오셨나요?"],
            "mensagem": ["Marco에게 메시지를 남겨주세요."],
            "momento_curto": ["Marco와의 특별한 순간 중 애틋하게 기억나는 순간이 있나요?",
                              "Marco와 함께한 특별한 순간 중 소중히 기억하는 순간이 있나요?"],
            "texto": ["텍스트"],
            "midia": ["사진 / 동영상"],
            "lembra": ["Marco를 떠올리게 하는 노래는 무엇인가요?",
                       "Marco가 생각나는 노래가 있나요?"],
            "indica": ["Marco에게 들어보라고 추천하고 싶은 노래",
                       "Marco에게 들려주고 싶은 노래를 추천해 주세요"],
            "autorizacao": ["게시 동의."],
        }
    elif idioma == "en":
        prefixos = {
            "nome": ["How would you like your name to appear in the publication?"],
            "instagram": ["Leave your Instagram @ here"],
            "pais": ["What country are you from?"],
            "mensagem": ["Leave your message for Marco."],
            "momento_curto": ["Is there a special moment with Marco that you remember fondly?"],
            "texto": ["Text"],
            "midia": ["Photo/Video"],
            "lembra": ["What song reminds you of Marco?"],
            "indica": ["Recommend a song for Marco to listen to"],
            "autorizacao": ["Publication Authorization."],
        }
    else:  # pt
        prefixos = {
            "nome": ["Como você gostaria que seu nome aparecesse na publicação?"],
            "instagram": ["Deixe seu Instagram @ aqui"],
            "pais": ["De qual país você é?"],
            "mensagem": ["Deixe sua mensagem para o Marco."],
            "momento_curto": ["Há um momento especial com o Marco do qual você se lembra com carinho?"],
            "texto": ["Texto"],
            "midia": ["Foto / Vídeo"],
            "lembra": ["Qual música te lembra o Marco?"],
            "indica": ["Recomende uma música para o Marco ouvir"],
            "autorizacao": ["Autorização de publicação."],
        }
    mapa = {}
    for chave, nomes in prefixos.items():
        mapa[chave] = indice_por_nome(cabecalhos, *nomes)
    # Coluna de aprovação (a Jamila adiciona no fim da planilha).
    mapa["status"] = indice_por_nome(cabecalhos, "Status")
    # Rascunhos de tradução automática (a automação preenche).
    mapa["rascunho_mensagem"] = {
        lang: indice_por_nome(cabecalhos, COL_RASCUNHO_MENSAGEM[lang])
        for lang in IDIOMAS}
    mapa["rascunho_memoria"] = {
        lang: indice_por_nome(cabecalhos, COL_RASCUNHO_MEMORIA[lang])
        for lang in IDIOMAS}
    # Textos finais da Jamila (correção dela; valem mais que o rascunho).
    mapa["texto_final_mensagem"] = {
        lang: indice_por_nome(cabecalhos, COL_FINAL_MENSAGEM[lang])
        for lang in IDIOMAS}
    mapa["texto_final_memoria"] = {
        lang: indice_por_nome(cabecalhos, COL_FINAL_MEMORIA[lang])
        for lang in IDIOMAS}
    # Nome antigo (só português): ainda vale como final em PT.
    if mapa["texto_final_mensagem"]["pt"] is None:
        mapa["texto_final_mensagem"]["pt"] = indice_por_nome(
            cabecalhos, COL_FINAL_MENSAGEM_ANTIGA)
    if mapa["texto_final_memoria"]["pt"] is None:
        mapa["texto_final_memoria"]["pt"] = indice_por_nome(
            cabecalhos, COL_FINAL_MEMORIA_ANTIGA)
    mapa["idioma"] = indice_por_nome(
        cabecalhos,
        "Escolha seu idioma Choose your language 언어를 선택하세요",
        "Escolha seu idioma")
    return mapa


def valor(linha, indice):
    if indice is None or indice >= len(linha):
        return ""
    return str(linha[indice]).strip()


def detectar_idioma(texto):
    t = normalizar(texto)
    if "portugu" in t:
        return "pt"
    if "english" in t:
        return "en"
    if "한국어" in texto or "korean" in t:
        return "ko"
    return "pt"


_PALAVRAS_EN = {"the", "and", "is", "are", "was", "were", "you", "your",
                "life", "light", "world", "hope", "when", "what", "that",
                "with", "from", "even", "just", "only", "bright", "days",
                "soul", "eyes", "truly", "believe", "gentle", "gift"}
_PALAVRAS_PT = {"o", "a", "de", "que", "e", "para", "com", "um", "uma",
                "seu", "sua", "meu", "minha", "quando", "sempre", "foi",
                "muito", "mais", "você", "ele", "ela", "isso", "nunca",
                "primeira", "vez", "momento", "foto", "show", "marco"}


def _detectar_idioma_texto(texto):
    """Idioma em que o texto foi de fato escrito (pt/en/ko).

    A coluna de idioma do formulário diz o que a fã escolheu,
    mas o texto pode estar em outro idioma (ex.: JamiStoker
    escolheu Português e escreveu a mensagem em inglês). Sem
    isso, o rascunho "em português" ficava com o texto em
    inglês e a tradução boa que já existia era apagada.
    Devolve None quando não dá para saber.
    """
    texto = str(texto or "")
    if any("\uac00" <= c <= "\ud7a3" for c in texto):
        return "ko"
    palavras = re.findall(r"[a-zà-ú]+", texto.lower())
    if not palavras:
        return None
    en = sum(1 for p in palavras if p in _PALAVRAS_EN)
    pt = sum(1 for p in palavras if p in _PALAVRAS_PT)
    if en >= 2 and en > pt:
        return "en"
    if pt >= 2 and pt > en:
        return "pt"
    return None


# ---------------------------------------------------------------------------
# FASE 1 — Rascunhos de tradução na planilha (antes de publicar)
# ---------------------------------------------------------------------------

def fase_rascunhos(sheets, planilha_id, aba, cabecalhos, linhas):
    """Traduz as respostas novas e escreve os rascunhos na planilha.

    Devolve {nº da linha (1-based na planilha): {"mensagem": {lang: texto},
    "memoria": {lang: texto}}} com os rascunhos que valem para
    aquela linha (os que já estavam na planilha + os que acabaram
    de ser escritos). Não publica nada no site.
    """
    rascunhos = {}
    escritas = []  # [{range, values}] para escrever de uma vez
    for pos, linha in enumerate(linhas):
        num_linha = pos + 2  # linha 1 é o cabeçalho
        idioma = detectar_idioma(valor(linha, indice_por_nome(
            cabecalhos,
            "Escolha seu idioma Choose your language 언어를 선택하세요",
            "Escolha seu idioma")))
        mapa = mapa_colunas(cabecalhos, idioma)

        nome = valor(linha, mapa["nome"])
        instagram = valor(linha, mapa["instagram"])
        if not nome:
            continue
        if normalizar(nome) in NOMES_TESTE or normalizar(instagram) in INSTAGRAMS_TESTE:
            continue  # linhas de teste nunca recebem rascunho
        if normalizar(valor(linha, mapa["status"])) == "rejeitado":
            continue  # rejeitado: não precisa traduzir
        if not autorizacao_ok(valor(linha, mapa["autorizacao"])):
            continue  # sem autorização: não vai publicar mesmo

        originais = {
            "mensagem": valor(linha, mapa["mensagem"]),
            "memoria": valor(linha, mapa["texto"]),
        }
        rascunho_linha = {"mensagem": {}, "memoria": {}}
        for tipo, coluna_rascunho in (
                ("mensagem", mapa["rascunho_mensagem"]),
                ("memoria", mapa["rascunho_memoria"])):
            original = originais[tipo]
            if not original:
                continue
            # Idioma do texto em si (pode diferir da escolha da fã).
            idioma_texto = _detectar_idioma_texto(original) or idioma
            for lang in IDIOMAS:
                indice = coluna_rascunho[lang]
                existente = valor(linha, indice) if indice is not None else ""
                if _eh_erro_traducao(existente):
                    # Rascunho antigo com texto de erro: trata como
                    # vazio para traduzir de novo e sobrescrever.
                    existente = ""
                if existente == original and lang != idioma_texto:
                    # Rascunho que é só o original sem traduzir
                    # (ex.: texto em inglês guardado na coluna PT):
                    # traduz de novo e sobrescreve.
                    existente = ""
                if existente:
                    # Rascunho já estava lá: usa ele, não sobrescreve.
                    rascunho_linha[tipo][lang] = existente
                    continue
                if lang == idioma_texto:
                    traduzido = original
                else:
                    traduzido = traduzir_texto(original, idioma_texto, lang)
                if traduzido:
                    rascunho_linha[tipo][lang] = traduzido
                    if indice is not None:
                        escritas.append({
                            "range": "{}!{}{}".format(
                                aba, letra_coluna(indice), num_linha),
                            "values": [[traduzido]],
                        })
                # Se a tradução falhou, a célula fica vazia e a
                # próxima rodada tenta de novo.
        if rascunho_linha["mensagem"] or rascunho_linha["memoria"]:
            rascunhos[num_linha] = rascunho_linha

    if escritas:
        try:
            sheets.spreadsheets().values().batchUpdate(
                spreadsheetId=planilha_id,
                body={"valueInputOption": "RAW", "data": escritas}).execute()
            print(f"Rascunhos de tradução escritos na planilha: {len(escritas)} células.")
        except Exception as e:
            print("  aviso: não consegui escrever os rascunhos na planilha:", e)
            print("  (dica: a conta de serviço precisa ser EDITORA da planilha,")
            print("   não só Leitora. Os rascunhos ficam valendo só nesta")
            print("   rodada e a próxima tenta escrever de novo.)")
    return rascunhos


def resolver_texto(linha, mapa, rascunho_tipo, origem, original, tipo):
    """Texto final de um idioma: correção da Jamila > rascunho >
    original (se for o idioma da fã) ou tradução na hora.

    Devolve {pt, en, ko}.
    """
    final = mapa["texto_final_" + tipo]
    resultado = {}
    for lang in IDIOMAS:
        corrigido = valor(linha, final[lang])
        if corrigido:
            resultado[lang] = corrigido
            continue
        if rascunho_tipo and rascunho_tipo.get(lang) \
                and not _eh_erro_traducao(rascunho_tipo[lang]):
            resultado[lang] = rascunho_tipo[lang]
            continue
        if lang == origem:
            resultado[lang] = original
            continue
        traduzido = traduzir_texto(original, origem, lang)
        resultado[lang] = traduzido or original
    return resultado


# ---------------------------------------------------------------------------
# Mídia (Drive -> JPG)
# ---------------------------------------------------------------------------

def baixar_e_converter(drive, drive_id, nome_original=""):
    """Baixa um arquivo do Drive; se for HEIC, converte para JPG.

    Devolve ("foto", caminho_local) ou ("video", None) ou
    ("placeholder", None) quando não foi possível baixar.
    """
    try:
        meta = drive.files().get(fileId=drive_id, fields="name,mimeType").execute()
        nome = meta.get("name", nome_original or drive_id)
        mime = meta.get("mimeType", "")
    except Exception as e:
        print(f"  aviso: não consegui ler o arquivo {drive_id}: {e}")
        return "placeholder", None

    eh_video = mime.startswith("video/") or nome.lower().endswith((".mp4", ".mov"))
    if eh_video:
        return "video", None

    eh_heic = (
        mime in ("image/heic", "image/heif")
        or nome.lower().endswith((".heic", ".heif"))
    )
    destino = os.path.join(FOTOS_DIR, drive_id + ".jpg")
    try:
        dados = drive.files().get_media(fileId=drive_id).execute()
        tmp = destino + ".orig"
        with open(tmp, "wb") as f:
            f.write(dados)
        if eh_heic:
            # heif-convert vem do pacote libheif-examples (instalado no workflow).
            r = subprocess.run(
                ["heif-convert", tmp, destino],
                capture_output=True, text=True, timeout=120)
            os.remove(tmp)
            if r.returncode != 0:
                print(f"  aviso: heif-convert falhou para {nome}: {r.stderr.strip()}")
                return "placeholder", None
        else:
            os.replace(tmp, destino)
        return "foto", "memorias/fotos/" + drive_id + ".jpg"
    except Exception as e:
        print(f"  aviso: não consegui baixar {nome}: {e}")
        return "placeholder", None


# ---------------------------------------------------------------------------
# Principal
# ---------------------------------------------------------------------------

def main():
    dados = carregar_dados_existentes()
    cabecalhos, linhas, drive, sheets, planilha_id, aba = ler_planilha()
    print(f"Linhas lidas da planilha: {len(linhas)} | colunas: {len(cabecalhos)}")
    for _idioma in IDIOMAS:
        _mapa = mapa_colunas(cabecalhos, _idioma)
        print(f"  colunas {_idioma}: nome={_mapa['nome']} mensagem={_mapa['mensagem']} "
              f"texto={_mapa['texto']} status={_mapa['status']} idioma={_mapa['idioma']}")

    # FASE 1 — rascunhos de tradução (antes de publicar; não
    # precisa da coluna Status para acontecer).
    rascunhos = fase_rascunhos(sheets, planilha_id, aba, cabecalhos, linhas)

    # FASE 2 — publicação (só Status=Aprovado).
    if indice_por_nome(cabecalhos, "Status") is None:
        print("A planilha ainda não tem a coluna 'Status'.")
        print("Os rascunhos de tradução já foram escritos (se havia")
        print("resposta nova), mas nada foi publicado.")
        print("A Jamila precisa adicionar as colunas do guia")
        print("(Status, Tradução automática ... e Texto final ...)")
        print("no fim da aba de respostas (ver automation/como-aprovar.md).")
        return 0

    momentos = dados.get("momentos", [])
    traducoes = dados.get("traducoes_momentos", {})
    musicas = dados.get("musicas_limpas", {})
    mensagens = dados.get("mensagens_formulario", [])

    # Índices do que já existe do formulário atual (para atualizar, não duplicar).
    por_nome_pais = {}
    for m in momentos:
        if m.get("fonte") == "dedicado-ao-d-marco":
            por_nome_pais[(normalizar(m.get("nome")), normalizar(m.get("pais")))] = m
    msg_por_nome_pais = {}
    for m in mensagens:
        msg_por_nome_pais[(normalizar(m.get("nome")), normalizar(m.get("pais")))] = m

    def proximo_numero_mensagem(prefixo):
        numeros = []
        for m in mensagens:
            mm = re.match(re.escape(prefixo) + r"-(\d+)$", str(m.get("id", "")))
            if mm:
                numeros.append(int(mm.group(1)))
        return (max(numeros) if numeros else 0) + 1

    proximos = {"brasil": proximo_numero_mensagem("brasil"),
                "internacional": proximo_numero_mensagem("internacional")}

    aprovados = 0
    novos = 0
    atualizados = 0
    removidos = 0
    vistos_aprovados = set()

    for pos, linha in enumerate(linhas):
        num_linha = pos + 2
        idioma = detectar_idioma(valor(linha, indice_por_nome(
            cabecalhos,
            "Escolha seu idioma Choose your language 언어를 선택하세요",
            "Escolha seu idioma")))
        mapa = mapa_colunas(cabecalhos, idioma)

        nome = valor(linha, mapa["nome"])
        instagram = valor(linha, mapa["instagram"])
        pais = valor(linha, mapa["pais"])
        if not nome:
            continue
        if normalizar(nome) in NOMES_TESTE or normalizar(instagram) in INSTAGRAMS_TESTE:
            continue  # linhas de teste nunca publicam

        status = normalizar(valor(linha, mapa["status"]))
        if status != "aprovado":
            continue
        if not autorizacao_ok(valor(linha, mapa["autorizacao"])):
            print(f"  pulando {nome}: autorização não marcada.")
            continue

        aprovados += 1
        chave = (normalizar(nome), normalizar(pais))
        vistos_aprovados.add(chave)

        rascunho_linha = rascunhos.get(num_linha, {})
        # Idioma de cada texto em si (pode diferir da escolha da fã).
        idioma_msg = (_detectar_idioma_texto(valor(linha, mapa["mensagem"]))
                      or idioma)
        idioma_mem = (_detectar_idioma_texto(valor(linha, mapa["texto"]))
                      or idioma)
        mensagem_txt = resolver_texto(
            linha, mapa, rascunho_linha.get("mensagem"), idioma_msg,
            valor(linha, mapa["mensagem"]), "mensagem")
        memoria_txt = resolver_texto(
            linha, mapa, rascunho_linha.get("memoria"), idioma_mem,
            valor(linha, mapa["texto"]), "memoria")
        momento_curto = valor(linha, mapa["momento_curto"])
        musica_lembra = valor(linha, mapa["lembra"])
        musica_indica = valor(linha, mapa["indica"])

        pais_norm = normalizar(pais)
        eh_brasil = pais_norm in ("brasil", "brazil")
        slug = slugify(nome)
        momento_id = ("br-" if eh_brasil else "int-") + slug

        # Se o momento já existe publicado por outra origem
        # (ex.: JamiStoker, que veio do formulário antigo e já
        # está no site com fotos anexadas por fora), não cria
        # um segundo momento igual nem mexe no que já está
        # publicado. Só a mensagem do mural e as músicas
        # são atualizadas abaixo.
        momento_outra_fonte = next(
            (mm for mm in momentos
             if mm.get("id") == momento_id
             and mm.get("fonte") != "dedicado-ao-d-marco"),
            None)

        existente = por_nome_pais.get(chave)
        if momento_outra_fonte is not None:
            momento = momento_outra_fonte
        elif existente:
            momento = existente
            atualizados += 1
        else:
            momento = {
                "id": momento_id, "nome": nome, "instagram": instagram,
                "pais": pais, "fonte": "dedicado-ao-d-marco",
                "status": "Aprovado",
            }
            momentos.append(momento)
            por_nome_pais[chave] = momento
            novos += 1

        if momento_outra_fonte is None:
            momento["nome"] = nome
            momento["instagram"] = instagram
            momento["pais"] = pais
            momento["momento"] = memoria_txt["pt"]
            momento["resposta_curta_momento"] = momento_curto
            momento["musicaLembra"] = musica_lembra
            momento["musicaIndica"] = musica_indica
            momento["status"] = "Aprovado"

            # Memória nas 3 línguas (a correção da Jamila vale mais
            # que o rascunho; o rascunho vale mais que o original).
            # Se a tradução falhou, mantém a tradução boa que já
            # estava em vez de apagá-la com o texto original.
            original_mem = valor(linha, mapa["texto"])
            traducao_existente = traducoes.get(momento_id, {})
            traducoes[momento_id] = {
                lang: (traducao_existente[lang]
                       if (memoria_txt[lang] == original_mem
                           and lang != idioma_mem
                           and traducao_existente.get(lang)
                           and traducao_existente[lang] != original_mem)
                       else memoria_txt[lang])
                for lang in IDIOMAS}

        # Mídia: baixa e converte; sem acesso ao arquivo, fica o marcador.
        midia = []
        for drive_id in extrair_drive_ids(valor(linha, mapa["midia"])):
            tipo, local = baixar_e_converter(drive, drive_id)
            if tipo == "video":
                midia.append({"id": drive_id, "tipo": "video"})
            elif tipo == "foto":
                midia.append({"id": drive_id, "tipo": "foto", "local": local})
            else:
                midia.append({"id": "placeholder-" + drive_id[:8], "tipo": "foto",
                              "placeholder": True, "arquivo_original": drive_id,
                              "status": "aguardando-conversao"})
        if midia and momento_outra_fonte is None:
            momento["midia"] = midia
        elif momento_outra_fonte is None:
            momento.setdefault("midia", [])

        # Músicas: preserva links já preenchidos; nunca inventa link.
        # O título que já estava no site (muitas vezes limpo à mão)
        # também é preservado: o texto cru do formulário não o
        # substitui (ex.: "crossing field - LISA *a Japonesa 😌"
        # não apaga "Crossing Field — LiSA").
        for tipo, titulo in (("lembra", musica_lembra), ("indica", musica_indica)):
            if not titulo:
                continue
            chave_musica = f"{tipo}-{momento_id}"
            if chave_musica not in musicas:
                musicas[chave_musica] = {
                    "titulo": titulo, "youtube": None,
                    "apple": None, "spotify": None,
                }

        # Mensagem do mural, nas 3 línguas.
        msg_existente = msg_por_nome_pais.get(chave)
        if msg_existente:
            mensagem = msg_existente
        else:
            prefixo = "brasil" if eh_brasil else "internacional"
            numero = proximos[prefixo]
            proximos[prefixo] += 1
            mensagem = {
                "id": f"{prefixo}-{numero}",
                "fonte": "dedicado-ao-d-marco", "status": "Aprovado",
            }
            mensagens.append(mensagem)
            msg_por_nome_pais[chave] = mensagem
        mensagem["nome"] = nome
        mensagem["instagram"] = instagram
        mensagem["pais"] = pais
        original_msg = valor(linha, mapa["mensagem"])
        # Compara ignorando quebras de linha e espaços: o texto
        # é o mesmo ainda que a planilha e o data.json guardem
        # as quebras de linha de forma diferente.
        texto_mudou = (mensagem.get("mensagem_original") is not None
                       and normalizar(mensagem.get("mensagem_original"))
                       != normalizar(original_msg))
        mensagem["mensagem_original"] = original_msg
        for lang, campo in (("pt", "mensagem_pt"), ("en", "mensagem_en"),
                            ("ko", "mensagem_coreano"), ("ko", "mensagem_ko")):
            novo = mensagem_txt[lang]
            atual = mensagem.get(campo)
            final_lang = valor(linha, mapa["texto_final_mensagem"][lang])
            # A correção da Jamila sempre vence.
            if final_lang and not _eh_erro_traducao(final_lang):
                mensagem[campo] = final_lang
                continue
            # Uma tradução boa que já estava no site vence o
            # rascunho automático (ex.: a tradução manual da
            # mensagem da JamiStoker não é trocada por uma
            # automática). Só vale se o texto original não mudou.
            if (not texto_mudou and atual and atual != original_msg
                    and not _eh_erro_traducao(atual)):
                continue
            # Nada mudou neste idioma: não reescreve à toa.
            if atual and normalizar(atual) == normalizar(novo):
                continue
            # Se a tradução falhou, o texto resolvido é só o original
            # em outro idioma: não apaga a tradução que já estava.
            if _eh_erro_traducao(novo):
                continue
            mensagem[campo] = novo

    # Remover o que deixou de ser aprovado (só do formulário atual).
    for m in list(momentos):
        if m.get("fonte") == "dedicado-ao-d-marco":
            chave = (normalizar(m.get("nome")), normalizar(m.get("pais")))
            if chave not in vistos_aprovados:
                momentos.remove(m)
                traducoes.pop(m["id"], None)
                musicas.pop("lembra-" + m["id"], None)
                musicas.pop("indica-" + m["id"], None)
                removidos += 1
    for m in list(mensagens):
        if m.get("fonte") == "dedicado-ao-d-marco":
            chave = (normalizar(m.get("nome")), normalizar(m.get("pais")))
            if chave not in vistos_aprovados:
                mensagens.remove(m)

    dados["momentos"] = momentos
    dados["traducoes_momentos"] = traducoes
    dados["musicas_limpas"] = musicas
    dados["mensagens_formulario"] = mensagens
    salvar_dados(dados)

    print(f"Aprovados nesta rodada: {aprovados}")
    print(f"Momentos novos: {novos} | atualizados: {atualizados} | removidos: {removidos}")
    print("data.json atualizado.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
