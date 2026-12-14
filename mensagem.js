/* =========================================================
   D.MARCO — MENSAGENS
   MURAL + GLOBO + FADA
========================================================= */

document.addEventListener("DOMContentLoaded", async () => {

    /* =====================================================
       API
    ====================================================== */

    const API_URL =
        "https://script.google.com/macros/s/AKfycbyj28gI2WD-ssp9hO-rtZ94_gMXfjOVDaBUXZcnOZKUBLSXHSqkJhGsKqbyiBbb-2vE/exec";


    /* =====================================================
       ELEMENTOS
    ====================================================== */

    const estados =
        document.querySelectorAll(".estado");

    const listaPaises =
        document.querySelector("#listaPaises");

    const tituloPais =
        document.querySelector("#paisNome");

    const listaMensagens =
        document.querySelector("#listaMensagens");

    const cartaPais =
        document.querySelector("#cartaPais");

    const cartaNome =
        document.querySelector("#cartaNome");

    const cartaTexto =
        document.querySelector("#cartaTexto");

    const contadorMensagens =
        document.querySelector(".mensagem-controles span");

    const carregando =
        document.querySelector("#carregando");

    const erro =
        document.querySelector("#erro");

    const tentarNovamente =
        document.querySelector("#tentarNovamente");

    const mensagemAnteriorBotao =
        document.querySelector("#mensagemAnterior");

    const mensagemProximaBotao =
        document.querySelector("#mensagemProxima");

    const globo =
        document.querySelector("#globo");

    const fadaCena =
        document.querySelector("#fadaCena");

   const fadaFala =
    document.querySelector("#fadaFala");

   const fadaVoo =
    document.querySelector(".fada-voo");

    const mensagemCarta =
        document.querySelector("#mensagemCarta");

    const mensagemVoltar =
        document.querySelector(".mensagens-voltar");


    /* =====================================================
       ESTADO
    ====================================================== */

    let mundoGlobo = null;

    let mensagens = [];

    /* Dados do formulário atual (data.json da automação).
       null = o arquivo não carregou; segue só com a API. */
    let dadosFormulario = null;

    let mensagensPais = [];

    let paisAtual = "";


    /* País tocado antes das mensagens carregarem. */
    let paisPendente = null;

    let indiceMensagem = 0;

    let indiceCoordenadasGlobo = {};


    /* Países fixos (fallback): os marcadores do globo aparecem
       imediatamente, mesmo antes das APIs responderem.
       A API atualiza os dados depois. */
    const COORDENADAS_FIXAS = [
        { name: "Brazil", lat: -10, lng: -55 },
        { name: "Argentina", lat: -34, lng: -64 },
        { name: "Poland", lat: 52, lng: 20 },
        { name: "Philippines", lat: 13, lng: 122 },
        { name: "Germany", lat: 51, lng: 9 },
        { name: "Colombia", lat: 4, lng: -72 }
    ];

    /* Quantidade de mensagens por país (fallback). */
    const PAISES_FIXOS = {
        brasil: 16,
        argentina: 2,
        polonia: 1,
        colombia: 1,
        filipinas: 1,
        alemanha: 1
    };

    let intervaloFada = null;

    let frameFada = 0;

    let tempoFada = [];

let animacaoMensagemId = 0;


    /* =====================================================
       IDIOMA
    ====================================================== */

    let idiomaAtual =
        localStorage.getItem("idiomaDMarco") || "ko";


    const traducoes = {

        ko: {

            tituloMural:
                "벽화",

            carregandoPlaneta:
                "행성을 불러오는 중…",

            subtitulo:
                "세계 곳곳에서 온 메시지",

            instrucaoGlobo:
                "글로브를 움직여 나라를 둘러보세요.<br>빛나는 곳을 눌러 메시지를 확인하세요.",

            instrucaoPais:
                "나라를 눌러<br>메시지를 확인하세요 ♡",

            listaMensagensTitulo:
                "당신을 위한 메시지",

            anterior:
                "이전",

            proxima:
                "다음",

            erro:
                "메시지를 불러오지 못했습니다.",

            tentarNovamente:
                "다시 시도",

            de:
                "보낸 사람",

            navParaVoce:
                "당신을 위해",

            navMensagens:
                "메시지",

            navMemorias:
                "추억",

            navAgradecimento:
                "감사",

            fadaFala:
                "메시지를 가져왔어요.",

            voltar:
                "돌아가기",

            musica:
                "음악",

            globoInterativo:
                "인터랙티브 지구본",

            voltarGlobo:
                "지구본으로 돌아가기",

            voltarMensagens:
                "메시지로 돌아가기",

            navegacao:
                "탐색",

            progresso:
                "{total}개 중 {lidas}개 읽음",

            todasLidas:
                "모든 메시지를 다 읽었어요 ✦",

            idioma:
                "언어"

        },


        pt: {

            tituloMural:
                "Mural",

            carregandoPlaneta:
                "Carregando o planeta…",

            subtitulo:
                "Mensagens ao redor do mundo",

            instrucaoGlobo:
                "Mova o globo para explorar os países.<br>Toque nas luzes para ver as mensagens.",

            instrucaoPais:
                "Toque em um país para ver<br>as mensagens ♡",

            listaMensagensTitulo:
                "Mensagens para você",

            anterior:
                "Anterior",

            proxima:
                "Próxima",

            erro:
                "Não foi possível carregar as mensagens.",

            tentarNovamente:
                "Tentar novamente",

            de:
                "De",

            navParaVoce:
                "PARA VOCÊ",

            navMensagens:
                "MENSAGENS",

            navMemorias:
                "MEMÓRIAS",

            navAgradecimento:
                "AGRADECIMENTO",

            fadaFala:
                "Trouxe uma mensagem para você.",

            voltar:
                "Voltar",

            musica:
                "Música",

            globoInterativo:
                "Globo interativo",

            voltarGlobo:
                "Voltar ao globo",

            voltarMensagens:
                "Voltar às mensagens",

            navegacao:
                "Navegação",

            progresso:
                "{lidas} de {total} lidas",

            todasLidas:
                "Você leu todas as mensagens ✦",

            idioma:
                "Idioma"

        },


        en: {

            tituloMural:
                "Mural",

            carregandoPlaneta:
                "Loading the planet…",

            subtitulo:
                "Messages from around the world",

            instrucaoGlobo:
                "Move the globe to explore the countries.<br>Tap the lights to see the messages.",

            instrucaoPais:
                "Tap a country to see<br>the messages ♡",

            listaMensagensTitulo:
                "Messages for you",

            anterior:
                "Previous",

            proxima:
                "Next",

            erro:
                "Could not load the messages.",

            tentarNovamente:
                "Try again",

            de:
                "From",

            navParaVoce:
                "FOR YOU",

            navMensagens:
                "MESSAGES",

            navMemorias:
                "MEMORIES",

            navAgradecimento:
                "THANK YOU",

            fadaFala:
                "I brought you a message.",

            voltar:
                "Back",

            musica:
                "Music",

            globoInterativo:
                "Interactive globe",

            voltarGlobo:
                "Back to the globe",

            voltarMensagens:
                "Back to messages",

            navegacao:
                "Navigation",

            progresso:
                "{lidas} of {total} read",

            todasLidas:
                "You've read all the messages ✦",

            idioma:
                "Language"

        }

    };


    function aplicarIdioma() {

        const traducao =
            traducoes[idiomaAtual] ||
            traducoes.ko;


        document.documentElement.lang =
            idiomaAtual === "pt"
                ? "pt-BR"
                : idiomaAtual === "ko"
                    ? "ko"
                    : "en";


        document
            .querySelectorAll("[data-i18n]")
            .forEach(elemento => {

                const chave =
                    elemento.dataset.i18n;

                if (
                    traducao[chave] !== undefined
                ) {

                    elemento.innerHTML =
                        traducao[chave];

                }

            });


        /* Rótulos de acessibilidade (aria-label) também
           acompanham o idioma escolhido. */
        document
            .querySelectorAll("[data-i18n-aria]")
            .forEach(elemento => {

                const chave =
                    elemento.dataset.i18nAria;

                if (
                    traducao[chave] !== undefined
                ) {

                    elemento.setAttribute(
                        "aria-label",
                        traducao[chave]
                    );

                }

            });


        atualizarProgresso();

    }


    /* Anti-flash: aplica ja os textos fixos no idioma salvo e
       revela a pagina, sem esperar o resto da inicializacao
       (globo, APIs). A inicializacao reaplica depois, igual. */
    aplicarIdioma();

    (function () {
        var rotulo = document.querySelector("[data-idioma-atual]");
        if (rotulo) {
            rotulo.textContent =
                idiomaAtual === "pt" ? "PT" :
                idiomaAtual === "en" ? "EN" : "KR";
        }
    })();

    if (window.revelarPaginaIdioma) window.revelarPaginaIdioma();


    /* =====================================================
       TROCAR DE IDIOMA NA HORA
       -----------------------------------------------------
       O seletor do topo muda o idioma em qualquer página
       e em qualquer tela, sem precisar voltar para a
       inicial. Além dos textos fixos, as listas, os
       rótulos do globo e a mensagem aberta também
       acompanham o idioma novo.
    ====================================================== */

    function trocarIdioma(novoIdioma) {

        if (
            !traducoes[novoIdioma] ||
            novoIdioma === idiomaAtual
        ) {

            fecharMenuIdioma();

            return;

        }


        idiomaAtual =
            novoIdioma;


        try {

            localStorage.setItem(
                "idiomaDMarco",
                novoIdioma
            );

        } catch (error) {

            /* Sem armazenamento: segue sem guardar. */

        }


        aplicarIdioma();

        renderizarPalavraFada();

        criarListaPaises();

        criarListaMensagens();

        atualizarPontosGlobo();

        atualizarCartaAberta();

        marcarBotaoIdioma();

        fecharMenuIdioma();

    }


    const botoesIdioma =
        document.querySelectorAll(
            "[data-idioma]"
        );


    function marcarBotaoIdioma() {

        botoesIdioma.forEach(botao => {

            botao.classList.toggle(
                "ativo",
                botao.dataset.idioma === idiomaAtual
            );

        });

        const rotuloAtual =
            document.querySelector(
                "[data-idioma-atual]"
            );

        if (rotuloAtual) {
            rotuloAtual.textContent =
                idiomaAtual === "pt"
                    ? "PT"
                    : idiomaAtual === "en"
                        ? "EN"
                        : "KR";
        }

    }


    botoesIdioma.forEach(botao => {

        botao.addEventListener(
            "click",
            () => trocarIdioma(
                botao.dataset.idioma
            )
        );

    });


    /* ---------- ABRIR / FECHAR O MENU ---------- */

    const botaoIdioma =
        document.querySelector(
            "[data-idioma-botao]"
        );

    const menuIdioma =
        document.querySelector(
            ".idioma-menu"
        );


    function fecharMenuIdioma() {

        if (!menuIdioma) {
            return;
        }

        menuIdioma.hidden = true;

        if (botaoIdioma) {

            botaoIdioma.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }


    if (botaoIdioma && menuIdioma) {

        botaoIdioma.addEventListener(
            "click",
            evento => {

                evento.stopPropagation();

                const aberto =
                    !menuIdioma.hidden;

                menuIdioma.hidden =
                    aberto;

                botaoIdioma.setAttribute(
                    "aria-expanded",
                    String(!aberto)
                );

            }
        );


        document.addEventListener(
            "click",
            evento => {

                if (
                    !menuIdioma.hidden &&
                    !menuIdioma.contains(
                        evento.target
                    ) &&
                    !botaoIdioma.contains(
                        evento.target
                    )
                ) {

                    fecharMenuIdioma();

                }

            }
        );


        document.addEventListener(
            "keydown",
            evento => {

                if (evento.key === "Escape") {

                    fecharMenuIdioma();

                }

            }
        );

    }


    /* =====================================================
       ESTADOS DA PÁGINA
    ====================================================== */

    function mostrarEstado(nome) {

        estados.forEach(estado => {

            estado.classList.toggle(
                "ativo",
                estado.dataset.estado === nome
            );

        });


        if (mensagemVoltar) {

            const mural =
                nome === "mural";

            mensagemVoltar.style.visibility =
                mural
                    ? "visible"
                    : "hidden";

            mensagemVoltar.style.pointerEvents =
                mural
                    ? "auto"
                    : "none";

        }


        if (
            nome === "mural" &&
            mundoGlobo
        ) {

            requestAnimationFrame(() => {

                ajustarGlobo();

            });

        }

    }


    /* =====================================================
       NORMALIZAÇÃO
    ====================================================== */

    function normalizarPais(pais) {

        return String(pais || "")
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, " ");

    }


    const aliases = {

        brasil:
            "brasil",

        brazil:
            "brasil",

        coreia:
            "coreia do sul",

        "coreia do sul":
            "coreia do sul",

        korea:
            "coreia do sul",

        "south korea":
            "coreia do sul",

        japao:
            "japao",

        japan:
            "japao",

        "estados unidos":
            "estados unidos",

        "united states":
            "estados unidos",

        usa:
            "estados unidos",

        eua:
            "estados unidos",

        franca:
            "franca",

        france:
            "franca",

        portugal:
            "portugal",

        mexico:
            "mexico",

        alemanha:
            "alemanha",

        germany:
            "alemanha",

        argentina:
            "argentina",

        chile:
            "chile",

        colombia:
            "colombia",

        peru:
            "peru",

        canada:
            "canada",

        italia:
            "italia",

        italy:
            "italia",

        espanha:
            "espanha",

        spain:
            "espanha",

        "reino unido":
            "reino unido",

        "united kingdom":
            "reino unido",

        uk:
            "reino unido",

        filipinas:
            "filipinas",

        philippines:
            "filipinas",

        polonia:
            "polonia",

        poland:
            "polonia"

    };


    function chavePais(pais) {

        const normalizada =
            normalizarPais(pais);

        return (
            aliases[normalizada] ||
            normalizada
        );

    }


    /* =====================================================
       NOMES DOS PAÍSES
    ====================================================== */

    const nomesPaises = {

        brasil: {
            ko: "브라질",
            pt: "Brasil",
            en: "Brazil"
        },

        "coreia do sul": {
            ko: "대한민국",
            pt: "Coreia do Sul",
            en: "South Korea"
        },

        japao: {
            ko: "일본",
            pt: "Japão",
            en: "Japan"
        },

        "estados unidos": {
            ko: "미국",
            pt: "Estados Unidos",
            en: "United States"
        },

        franca: {
            ko: "프랑스",
            pt: "França",
            en: "France"
        },

        portugal: {
            ko: "포르투갈",
            pt: "Portugal",
            en: "Portugal"
        },

        mexico: {
            ko: "멕시코",
            pt: "México",
            en: "Mexico"
        },

        alemanha: {
            ko: "독일",
            pt: "Alemanha",
            en: "Germany"
        },

        argentina: {
            ko: "아르헨티나",
            pt: "Argentina",
            en: "Argentina"
        },

        chile: {
            ko: "칠레",
            pt: "Chile",
            en: "Chile"
        },

        colombia: {
            ko: "콜롬비아",
            pt: "Colômbia",
            en: "Colombia"
        },

        peru: {
            ko: "페루",
            pt: "Peru",
            en: "Peru"
        },

        canada: {
            ko: "캐나다",
            pt: "Canadá",
            en: "Canada"
        },

        italia: {
            ko: "이탈리아",
            pt: "Itália",
            en: "Italy"
        },

        espanha: {
            ko: "스페인",
            pt: "Espanha",
            en: "Spain"
        },

        filipinas: {
            ko: "필리핀",
            pt: "Filipinas",
            en: "Philippines"
        },

        polonia: {
            ko: "폴란드",
            pt: "Polônia",
            en: "Poland"
        },

        "reino unido": {
            ko: "영국",
            pt: "Reino Unido",
            en: "United Kingdom"
        }

    };


    function nomePais(pais) {

        const chave =
            chavePais(pais);

        const dados =
            nomesPaises[chave];

        if (dados) {

            return (
                dados[idiomaAtual] ||
                dados.ko
            );

        }


        return String(pais || "");

    }


    /* =====================================================
       CONFIGURAÇÃO DOS MARCADORES DO GLOBO
    ====================================================== */

    const CONFIG_GLOBO = {

        brasil: {
            en: "BRAZIL",
            ko: "브라질",
            bandeira: "🇧🇷",
            lado: "esquerda",
            linha: 62,
            angulo: 15,
            offsetX: 0,
            offsetY: 0
        },

        "coreia do sul": {
            en: "SOUTH KOREA",
            ko: "대한민국",
            bandeira: "🇰🇷",
            lado: "direita",
            linha: 62,
            angulo: -10,
            offsetX: 0,
            offsetY: 0
        },

        japao: {
            en: "JAPAN",
            ko: "일본",
            bandeira: "🇯🇵",
            lado: "direita",
            linha: 55,
            angulo: 12,
            offsetX: 0,
            offsetY: 0
        },

        "estados unidos": {
            en: "UNITED STATES",
            ko: "미국",
            bandeira: "🇺🇸",
            lado: "esquerda",
            linha: 60,
            angulo: -15,
            offsetX: 0,
            offsetY: 0
        },

        franca: {
            en: "FRANCE",
            ko: "프랑스",
            bandeira: "🇫🇷",
            lado: "direita",
            linha: 48,
            angulo: -20,
            offsetX: 0,
            offsetY: -25
        },

        portugal: {
            en: "PORTUGAL",
            ko: "포르투갈",
            bandeira: "🇵🇹",
            lado: "esquerda",
            linha: 45,
            angulo: 20,
            offsetX: 0,
            offsetY: 20
        },

        mexico: {
            en: "MEXICO",
            ko: "멕시코",
            bandeira: "🇲🇽",
            lado: "esquerda",
            linha: 55,
            angulo: -15,
            offsetX: 0,
            offsetY: 0
        },

        chile: {
            en: "CHILE",
            ko: "칠레",
            bandeira: "🇨🇱",
            lado: "esquerda",
            linha: 50,
            angulo: 10,
            offsetX: 0,
            offsetY: 0
        },

        argentina: {
            en: "ARGENTINA",
            ko: "아르헨티나",
            bandeira: "🇦🇷",
            lado: "esquerda",
            linha: 50,
            angulo: 12,
            offsetX: 0,
            offsetY: 0
        },

        colombia: {
            en: "COLOMBIA",
            ko: "콜롬비아",
            bandeira: "🇨🇴",
            lado: "esquerda",
            linha: 50,
            angulo: 12,
            offsetX: 0,
            offsetY: 0
        },

        alemanha: {
            en: "GERMANY",
            ko: "독일",
            bandeira: "🇩🇪",
            lado: "direita",
            linha: 50,
            angulo: -25,
            offsetX: 0,
            offsetY: -35
        },

        polonia: {
            en: "POLAND",
            ko: "폴란드",
            bandeira: "🇵🇱",
            lado: "direita",
            linha: 58,
            angulo: 25,
            offsetX: 0,
            offsetY: 35
        },

        filipinas: {
            en: "PHILIPPINES",
            ko: "필리핀",
            bandeira: "🇵🇭",
            lado: "direita",
            linha: 60,
            angulo: 0,
            offsetX: 0,
            offsetY: 0
        }

    };


    /* =====================================================
       AGRUPAR PAÍSES
    ====================================================== */

    function agruparPaises() {

        const grupos = {};

        mensagens.forEach(mensagem => {

            const pais =
                chavePais(mensagem.pais);

            if (!pais) return;

            if (!grupos[pais]) {

                grupos[pais] = [];

            }

            grupos[pais].push(
                mensagem
            );

        });

        return grupos;

    }


    /* =====================================================
       TRADUÇÕES DAS MENSAGENS DOS FÃS
       -----------------------------------------------------
       A API traz cada mensagem no idioma original e em
       coreano (mensagem_original / mensagem_coreano).
       Para o idioma escolhido acompanhar a página inteira,
       as traduções que faltam ficam aqui, por id:
       - pt: tradução para português (ausente = o original
         já está em português e é usado como está)
       - en: tradução para inglês (ausente = o original
         já está em inglês e é usado como está)
       O coreano sempre vem da API (mensagem_coreano).
       Mensagens novas, sem tradução aqui, mostram o
       original — nada quebra.
    ====================================================== */

    const traducoesMensagens = {

        "brasil-1": {
            en: "I just want to thank you for your performance here in Rio. I left there feeling stronger and excited about life again, enchanted by your dedication, lightness, affection, and fun!"
        },

        "brasil-2": {
            en: "Hi! I met DJ Marco when he came on the El Capitxn tour and passed through Rio de Janeiro. I fell in love with him at first sight and became a fan.... He is a very cheerful, kind-hearted, and cute person.... I hope he comes back to Brazil. We are waiting... ✨🫰🏽",
            ko: "안녕하세요. 엘 카피튼 투어로 마르코 DJ가 리우데자네이루에 왔을 때 그를 알게 됐고, 첫눈에 반해서 팬이 됐어요.... 정말 밝고 마음씨 좋고 귀여운 사람이에요.... 그가 다시 브라질에 오길 바라요. 우리는 기다리고 있어요... ✨🫰🏽"

        },

        "brasil-3": {
            pt: "Queria que ele soubesse o quanto ele é incrível e talentoso, uma pessoa cheia de alegria e carisma. Por onde ele passa, ele ilumina o caminho; as pessoas têm muita sorte de ter o Marco na vida delas.",
            ko: "마르코가 자신이 얼마나 대단하고 재능 있는 사람인지 알았으면 좋겠어요. 그는 기쁨과 매력이 가득한 사람이에요. 어디를 가든 길을 환하게 밝혀줘요. 사람들은 삶 속에 마르코가 있어 정말 행운이에요."

        },

        "brasil-4": {
            pt: `Para o querido Marco,
Quando você ler esta carta, espero que esteja sorrindo e com o coração feliz.
Nunca se esqueça de que, em todos os cantos do mundo, há muitas pessoas que amam você e pensam em você com carinho.
Obrigada de coração por compartilhar conosco o seu esforço, o seu talento e o seu coração caloroso. Você talvez não saiba, mas já foi consolo e força para muitas pessoas, e para mim também. ❤️‍🩹
Pense sempre na sua saúde em primeiro lugar e, quando precisar, descanse bastante. Estaremos sempre aqui, torcendo por você em todos os momentos, e estaremos com você.
Espero que a sua vida seja cheia de paz e felicidade, e que nunca faltem motivos para sorrir. Você é uma pessoa que merece todo o amor do mundo.
Amo você. ❤️`,
            en: `To my beloved Marco,
When you read this letter, I hope you are smiling brightly and feeling happy.
Please never forget that there are so many people all over the world who love you and hold you dear.
Thank you from the bottom of my heart for sharing your hard work, your talent, and your warm heart with us. You may not know it, but you have already been a comfort and a strength to so many people — and to me as well. ❤️‍🩹
Please always put your health first, and when you need to, rest as much as you need. We will always be here, cheering you on at every moment, and we will be with you.
I hope your life is filled with peace and happiness, and that you never run out of reasons to smile. You are someone who deserves all the love in the world.
I love you. ❤️`,
            en: "Dear Marco,\nWhen you read this letter, I hope you are smiling brightly and feeling happy.\nPlease never forget that there are so many people all over the world who love you and hold you dear.\nThank you from the bottom of my heart for sharing your hard work, your talent, and your warm heart with us. You may not know it, but you have already been a comfort and a strength to so many people — and to me as well. ❤️‍🩹\nPlease always put your health first, and when you need to, rest as much as you need. We will always be here, cheering you on at every moment, and we will be with you.\nI hope your life is filled with peace and happiness, and that you never run out of reasons to smile. You are someone who deserves all the love in the world.\nI love you. ❤️"

        },

        "brasil-5": {
            en: `For two years I have been following this fun and funny person that you are. You are exactly the kind of person I want to have close by — someone with good energy, who knows how to enjoy the moments, and with whom I can feel comfortable showing this side of me too. Thank you for being this way. 🫶🏻🇧🇷

I wish you lots of health, happiness, success, and many achievements in all your dreams and goals. 🫶🏻🇧🇷

I hope that, at the end of a hard day, tiredness and sadness find no room in your heart, and that all your trials give way to full bloom. 🫶🏻🇧🇷`,
            en: "For two years I've been following the fun, funny person you are. You are exactly the kind of person I want to have close by — someone with good energy, who knows how to enjoy the moments, and with whom I can feel comfortable showing this side of me too. Thank you for being this way. 🫶🏻🇧🇷\n\nI wish you lots of health, happiness, success, and many achievements in all your dreams and goals. 🫶🏻🇧🇷\n\nI hope that, at the end of a hard day, tiredness and sadness find no room in your heart, and that all your trials give way to full bloom. 🫶🏻🇧🇷",
            ko: "2년 동안 당신이 보여주는 유쾌하고 재미있는 모습을 지켜봐 왔어요. 당신은 제가 곁에 두고 싶은 사람의 모습 그대로예요. 좋은 에너지를 가지고 있고, 순간을 즐길 줄 알며, 저 역시 편안하게 제 이런 모습을 보여줄 수 있게 해주는 사람이에요. 늘 그런 사람으로 있어줘서 고마워요. 🫶🏻🇧🇷\n\n당신에게 언제나 건강과 행복, 성공이 함께하고, 이루고 싶은 모든 꿈과 목표를 마음껏 이루어 나가길 바라요. 🫶🏻🇧🇷\n\n힘든 하루가 끝난 뒤에는 피로와 슬픔이 당신의 마음에 머물 자리를 찾지 못했으면 좋겠어요. 그리고 당신이 마주하는 모든 시련이 지나가고, 그 자리에 아름다운 꽃이 활짝 피어나기를 바라요. 🫶🏻🇧🇷"

        },

        "brasil-6": {
            pt: "Para o menino que fez o show mais incrível e inesquecível de que já participei: sem dúvida, você arrasou em Porto Alegre. Espero que volte sempre, e que tenha gostado do doce que te dei no fim do show. Sinto a sua falta. Volte sempre 🖤🦈",
            en: "To the boy who made the most amazing and unforgettable show I have ever been to — without a doubt, you rocked Porto Alegre. I hope you always come back, and I hope you liked the candy I gave you at the end of the show. I miss you. Always come back 🖤🦈"
        },

        "brasil-7": {
            en: "We will always be with you. Thank you for so much affection. I love you! 🖤✨️",
            ko: "우리는 언제나 당신과 함께할 거예요. 이렇게 많은 따뜻한 마음 고마워요. 사랑해요! 🖤✨️"

        },

        "brasil-8": {
            en: "Dear Marco, first of all I want to thank God for your existence, for the person you are, for your effort, your work, your dedication, and the attention you always give us! Thank you for always being so caring and hardworking. Your joy is contagious, and I am so happy to have met you.",
            ko: "마르코에게, 먼저 당신이 이 세상에 존재해 주는 것과 당신이라는 사람 자체에 대해, 그리고 언제나 저희에게 주는 노력과 일, 헌신과 관심에 대해 하나님께 감사드리고 싶어요! 언제나 다정하고 열심히 노력하는 사람이 되어줘서 고마워요. 당신의 기쁨은 주변 사람들에게도 번져 나가고, 당신을 만나게 되어 정말 행복해요."

        },

        "brasil-9": {
            en: "Keep on being this special person you are for everyone who admires you.",
            ko: "당신을 동경하는 모든 사람들에게 언제나 지금처럼 특별한 사람으로 있어주세요."

        },

        "brasil-10": {
            pt: "As palavras mais sinceras são ditas todos os dias por quem mais nos ama. Mesmo longe, você nunca estará sozinho. Em todos os lugares deste planeta enorme, há pessoas que gostam da sua personalidade e do seu trabalho. Parabéns por ser um exemplo e por sempre se esforçar tanto, e obrigada. Nunca se esqueça do amor que sentimos por você! Esse amor é sincero, caloroso e cheio de respeito. Nunca desista.",
            en: "The most heartfelt words are shared every day by the people who love us most. Even far away, you will never be alone. Everywhere on this huge planet, there are people who love your personality and your work. Congratulations on being a role model and for always putting in so much effort — and thank you. Never forget the love we feel for you! That love is sincere, warm, and full of respect. Never give up."
        },

        "brasil-11": {
            en: "Marco, may your journey be filled with achievements, joy, and lots of health. You deserve all the love in the world. Keep being this wonderful person!"
        },

        "brasil-12": {
            en: "I first got to know PLZ1MORETEQUILA at the El Capitxn show here in São Paulo, and I was completely amazed — it was an incredible show. I hope Marco and Arte get much more recognition, because they are amazing, and the energy they bring to their performance is surreal.\nAnd I definitely want to get to know much more of their work 🥰🫶🏻",
            ko: "여기 상파울루에서 열린 EL CAPITXN의 공연에서 PLZ1MORETEQUILA를 처음 알게 되었는데, 정말 깊은 인상을 받았어요. 정말 멋진 공연이었어요. 마르코와 아르테가 더 많은 사람들에게 인정받았으면 좋겠어요. 두 사람은 정말 멋진 사람들이고, 무대에서 보여주는 에너지가 정말 놀라웠어요.\n앞으로 두 사람의 활동을 더 많이 알아가고 싶어요. 🥰🫶🏻"

        },

        "brasil-13": {
            pt: "Foi a minha primeira vez interagindo com você, e eu gostei muito do seu trabalho e da energia que você transmite. Percebi que, além de ser um artista talentoso, você é um amigo e uma fonte de apoio — e eu te admiro ainda mais por isso."
        },

        "brasil-14": {
            en: "I would like to thank you for coming to Recife, for your attention to the audience and for interacting with us — my heart overflowed with joy. Keep being this way, a charismatic and engaging person. I wish you all the best. I will never forget you. Even from far away, I will be praying for you. I love you 💙",
            ko: "헤시피에 와주셔서 정말 감사해요. 팬들에게 보여주신 관심과 소통 덕분에 제 마음이 기쁨으로 가득 찼어요. 앞으로도 지금처럼 다정하고 매력적이며 팬들과 잘 소통하는 사람으로 있어주세요. 당신에게 언제나 좋은 일들만 가득하기를 바라요. 절대 당신을 잊지 않을 거예요. 멀리 떨어져 있어도 언제나 당신을 위해 기도할게요. 사랑해요 💙"

        },

        "brasil-15": {
            en: `I loved your vibe so much, the way you are with people, and especially the love you share. I also think it is so beautiful how you receive all the love the fans give you. To me, that says a lot about the incredible human being you are. ❤️

We fans are so, so, so grateful for all the love you share with us and for making every moment feel so special.

And I hope that soon we can be talking in Spanish too! It would be so special to speak with you in my own language.

Thank you for being exactly who you are. Muack!`,
            en: "I loved your vibe so much, the way you are with people, and especially the love you share. I also think it is so beautiful how you receive all the love the fans give you. To me, that says a lot about the incredible human being you are. ❤️\n\nWe fans are so, so, so grateful for all the love you share with us and for making every moment feel so special.\n\nAnd I hope that soon we can be talking in Spanish too! It would be so special to speak with you in my own language.\n\nGracias por ser exactamente como eres. Muack!",
            ko: "당신의 분위기와 사람들을 대하는 모습, 그리고 무엇보다 당신이 전해주는 따뜻한 마음이 정말 좋아요. 팬들이 보내는 모든 사랑을 받아주는 당신의 모습도 정말 아름답다고 생각해요. 저에게는 그것만으로도 당신이 얼마나 멋진 사람인지 알 수 있어요. ❤️\n\n저희 팬들은 당신이 보내주는 이 따뜻한 마음과 모든 순간을 특별하게 만들어주는 것에 정말, 정말, 정말 감사하고 있어요.\n\n그리고 머지않아 우리도 스페인어로 이야기를 나눌 수 있으면 좋겠어요! 당신과 제 모국어로 이야기할 수 있다면 정말 특별할 것 같아요.  Gracias por ser exactamente como eres. Muack!"

        },

        "brasil-16": {
            pt: "A música nos faz esquecer as preocupações e, graças a ela, podemos libertar o coração. Continue trazendo alegria às pessoas com a música e volte ao Brasil em breve!!! Amo você!",
            en: "Music makes us forget our worries, and thanks to it, we can set our hearts free. Please keep bringing joy to people through music, and come back to Brazil soon!!! I love you!"
        },

        "brasil-17": {
            pt: `A capacidade de iluminar a vida dos outros é um dom. Será que alguém tão gentil pode mesmo existir em um mundo tão vasto?
O que se vê aqui
é apenas um fragmento
do que meus olhos percebem
e do que minha imaginação pinta.
É difícil acreditar
que uma alma possa carregar tanta luz.
Mas até os céus mais brilhantes
têm suas tempestades.
Quando esses dias chegarem,
espero que passem depressa.
Assim como a sua luz, mesmo de longe, ilumina os meus dias,
espero que a arte criada aqui possa iluminar os seus, mesmo que só um pouquinho.

*Por Stoker

Abril, 2026.`
        },

        "internacional-1": {
            pt: "Quero que ele saiba que a energia dele fez o show do ElCapitxn ser ainda mais incrível para mim ♡"
        },

        "internacional-2": {
            pt: "Amo você, Marco, você é incrível. Desejo tudo de melhor para você."
        },

        "internacional-3": {
            pt: "Para MARCO, Heo Jun ssi, sou muito grata por conhecer uma pessoa como você. Você é muito radiante e tem muita positividade dentro de você. Toda vez que vejo suas postagens ou assisto às suas lives no TikTok, esses seus olhos brilham muito, muito forte. Você tem um lado divertido e profissional ao mesmo tempo. Apesar da sua agenda cheia, você nunca esquece as pessoas que estão esperando por você e sempre faz o possível para vir. Todos os seus esforços valeram muito a pena, e espero que você saiba que todos nós somos muito gratos por tudo isso. Você tem muito talento como DJ e uma voz muito boa. Espero que você continue fazendo o que ama e o que curte. Estamos sempre aqui, torcendo por você. Hwaiting!"
        },

        "internacional-4": {
            pt: `Querido Marco, além das suas habilidades incríveis atrás das pick-ups, você carrega uma aura e uma performance incríveis! É divertido estar com você, e você com certeza sabe como uma festa deve ser! Estou muito feliz por ter visto o seu talento três vezes, em Munique e em Bochum, e espero que um dia você volte para nós, na Alemanha! Estou muito feliz por ter conseguido curtir uma festa com você em Bochum, e vou guardar essa memória para sempre!

Nunca deixe de ser você mesmo!`
        },

        "internacional-5": {
            pt: "Foi incrível, me diverti muito. É incrível como pessoas de outro lugar podem fazer você se sentir tão bem. Obrigada.",
            en: "It was amazing, I had a great time. It is amazing how people from another place can make you feel so good. Thank you."
        },

        "internacional-6": {
            pt: "Querido Marco, a sua dedicação ao que você faz é muito visível e cativante. Obrigada por dar o melhor de você em cada show. Você não tem ideia do bem que faz ouvir você. Você tem uma personalidade linda. É um verdadeiro prazer ter conhecido você, você é uma pessoa calorosa e linda. Espero poder ver você de novo na Argentina, e quero fazer com que mais pessoas possam conhecer você e sintam o que eu senti ao ver você. Estarei esperando você no próximo ano 🫰",
            en: "Dear Marco, your dedication to what you do is very noticeable and captivating. Thank you for giving your best at every show. You have no idea how good it feels to listen to you. You have a beautiful personality. It is a real pleasure to have met you — you are a warm and beautiful person. I hope I can see you again in Argentina, and I want more people to meet you and feel what I felt when I saw you. I will be waiting for you next year 🫰"
        }

    };


    /* =====================================================
       TEXTO DA MENSAGEM
    ====================================================== */

    function textoMensagem(mensagem) {

        if (!mensagem) {
            return "";
        }


        /* Coreano corrigido e aprovado (2026-12-12): quando
           existe aqui, vale por cima do coreano da API e do
           formulário. Precisa vir antes do porIdioma. */
        if (idiomaAtual === "ko") {
            const koCorrigido =
                traducoesMensagens[mensagem.id] &&
                traducoesMensagens[mensagem.id].ko;
            if (koCorrigido) {
                return String(koCorrigido).trim();
            }
        }

        /* Mensagens do formulário atual (data.json da automação):
           já vêm nas 3 línguas (mensagem_pt / mensagem_en /
           mensagem_coreano). Quando existem, valem direto. */
        const porIdioma = {
            pt: mensagem.mensagem_pt,
            en: mensagem.mensagem_en,
            ko: mensagem.mensagem_coreano || mensagem.mensagem_ko
        };

        if (porIdioma[idiomaAtual]) {

            return String(
                porIdioma[idiomaAtual]
            ).trim();

        }


        if (idiomaAtual === "ko") {

            return String(
                mensagem.mensagem_coreano ||
                mensagem.mensagem_original ||
                mensagem.mensagem ||
                ""
            ).trim();

        }


        /* Tradução fiel no idioma escolhido, quando existe.
           Sem tradução, mostra o original. */
        const traducaoMensagem =
            traducoesMensagens[mensagem.id];

        if (
            traducaoMensagem &&
            traducaoMensagem[idiomaAtual]
        ) {

            return String(
                traducaoMensagem[idiomaAtual]
            ).trim();

        }


        return String(
            mensagem.mensagem_original ||
            mensagem.mensagem ||
            ""
        ).trim();

    }


    /* =====================================================
       MENSAGENS LIDAS
       -----------------------------------------------------
       Quando ele abre uma mensagem, ela fica marcada
       como lida e guardada no aparelho dele, para ele
       saber o que ainda falta ler. Mensagens novas
       que chegarem depois começam como não lidas.
    ====================================================== */

    const CHAVE_LIDAS =
        "mensagensLidasDMarco";


    let mensagensLidas =
        new Set();

    try {

        mensagensLidas =
            new Set(
                JSON.parse(
                    localStorage.getItem(
                        CHAVE_LIDAS
                    ) || "[]"
                )
            );

    } catch (error) {

        mensagensLidas =
            new Set();

    }


    function salvarLidas() {

        try {

            localStorage.setItem(
                CHAVE_LIDAS,
                JSON.stringify(
                    [...mensagensLidas]
                )
            );

        } catch (error) {

            /* Sem armazenamento: segue sem guardar. */

        }

    }


    function quantidadeLidas() {

        return mensagens.filter(
            mensagem =>
                mensagensLidas.has(
                    mensagem.id
                )
        ).length;

    }


    function atualizarProgresso() {

        const elemento =
            document.querySelector(
                "#progressoLeitura"
            );


        if (!elemento) {
            return;
        }


        const total =
            mensagens.length;


        if (!total) {

            elemento.textContent =
                "";

            return;

        }


        const lidas =
            quantidadeLidas();


        const traducao =
            traducoes[idiomaAtual] ||
            traducoes.ko;


        if (lidas >= total) {

            elemento.textContent =
                traducao.todasLidas;

        } else {

            elemento.textContent =
                (traducao.progresso || "")
                    .replace(
                        "{lidas}",
                        String(lidas)
                    )
                    .replace(
                        "{total}",
                        String(total)
                    );

        }

    }


    function marcarComoLida(id) {

        if (
            !id ||
            mensagensLidas.has(id)
        ) {

            return;

        }


        mensagensLidas.add(id);

        salvarLidas();

        atualizarProgresso();

    }


    /* =====================================================
       LISTA DE PAÍSES
    ====================================================== */

    function criarListaPaises() {

        if (!listaPaises) {
            return;
        }


        listaPaises.innerHTML = "";


        let grupos =
            agruparPaises();

        /* Sem dados da API ainda: usa os países fixos. */
        if (Object.keys(grupos).length === 0) {
            grupos = {};
            Object.keys(PAISES_FIXOS).forEach(chave => {
                grupos[chave] = new Array(PAISES_FIXOS[chave]).fill({});
            });
        }


        const paises =
            Object.keys(grupos)
                .sort((a, b) =>
                    nomePais(a).localeCompare(
                        nomePais(b),
                        idiomaAtual === "ko"
                            ? "ko"
                            : "pt-BR"
                    )
                );


        paises.forEach(pais => {

            const botao =
                document.createElement("button");


            botao.type =
                "button";


            botao.className =
                "pais-item";


            const temNaoLida =
                grupos[pais].some(
                    mensagem =>
                        !mensagensLidas.has(
                            mensagem.id
                        )
                );


            botao.innerHTML = `

                <span class="pais-pin">
                    ⌖
                </span>

                <span class="pais-nome">
                    ${nomePais(pais)}
                </span>

                ${temNaoLida ? '<span class="pais-nao-lida" aria-hidden="true"></span>' : ""}

                <span class="pais-contagem">
                    ${String(
                        grupos[pais].length
                    ).padStart(2, "0")}
                </span>

                <span class="pais-seta">
                    ›
                </span>

            `;


            botao.addEventListener(
                "click",
                () => abrirPais(pais)
            );


            listaPaises.appendChild(
                botao
            );

        });

    }


    /* =====================================================
       LISTA DE MENSAGENS
    ====================================================== */

    function criarListaMensagens() {

        if (!listaMensagens) {
            return;
        }


        listaMensagens.innerHTML = "";


        mensagensPais.forEach(
            (mensagem, indice) => {

                const botao =
                    document.createElement("button");


                botao.type =
                    "button";


                botao.className =
                    "mensagem-item";


                const numero =
                    String(indice + 1)
                        .padStart(2, "0");


                const naoLida =
                    !mensagensLidas.has(
                        mensagem.id
                    );


                const nome =
                    mensagem.nome ||
                    (
                        idiomaAtual === "ko"
                            ? "익명"
                            : idiomaAtual === "en"
                                ? "Anonymous"
                                : "Anônimo"
                    );


                botao.innerHTML = `

                    <span class="mensagem-numero">
                        ${numero}
                    </span>

                    ${naoLida ? '<span class="mensagem-nao-lida" aria-hidden="true"></span>' : ""}

                    <span class="mensagem-item-conteudo">

                        <strong>
                            ${nome}
                        </strong>

                        <small>
                            ${textoMensagem(mensagem)}
                        </small>

                    </span>

                    <span class="mensagem-item-seta">
                        ›
                    </span>

                `;


                botao.addEventListener(
                    "click",
                    () => {

                        indiceMensagem =
                            indice;

                        prepararMensagem();

                    }
                );


                listaMensagens.appendChild(
                    botao
                );

            }
        );

    }


    /* =====================================================
       ABRIR PAÍS
    ====================================================== */

    function abrirPais(pais) {

        const grupos =
            agruparPaises();


        mensagensPais =
            grupos[chavePais(pais)] || [];


        if (!mensagensPais.length) {

            /* API ainda nao voltou: guarda e abre quando chegar. */
            paisPendente =
                chavePais(pais);

            return;
        }


        paisAtual =
            chavePais(pais);


        indiceMensagem =
            0;


        if (tituloPais) {

            tituloPais.textContent =
                nomePais(paisAtual);

        }


        criarListaMensagens();


        mostrarEstado(
            "pais"
        );

    }


    /* =====================================================
       PREPARAR MENSAGEM
    ====================================================== */

    /* Atualiza só os textos da mensagem aberta,
       sem recomeçar a animação da fada. */
    function atualizarCartaAberta() {

        const mensagem =
            mensagensPais[indiceMensagem];


        if (!mensagem) {
            return;
        }


        if (cartaPais) {

            cartaPais.textContent =
                nomePais(paisAtual);

        }


        if (cartaNome) {

            const traducao =
                traducoes[idiomaAtual] ||
                traducoes.ko;


            cartaNome.textContent =
                mensagem.nome
                    ? `${traducao.de} ${mensagem.nome}`
                    : "";

        }


        if (cartaTexto) {

            cartaTexto.textContent =
                textoMensagem(mensagem);

        }


        if (contadorMensagens) {

            contadorMensagens.textContent =
                `${indiceMensagem + 1} / ${mensagensPais.length}`;

        }


        /* SETA DE ANTERIOR ESCONDIDA NA PRIMEIRA MENSAGEM:
           na primeira mensagem do pais, a seta de anterior
           nao existe (senao ela voltaria para a ultima
           mensagem). Nas outras, aparece normal. */
        if (mensagemAnteriorBotao) {

            mensagemAnteriorBotao.style.display =
                indiceMensagem === 0 ? "none" : "";

        }

    }


    function prepararMensagem() {

        const mensagem =
            mensagensPais[indiceMensagem];


        if (!mensagem) {
            return;
        }


        /* Abrir a mensagem marca ela como lida e
           atualiza os pontos das listas. */
        marcarComoLida(mensagem.id);

        criarListaMensagens();

        criarListaPaises();


        /* CORRECAO DO FLASH: esconder o cartao na hora, sem a
           transicao de saida, antes de trocar o texto (senao o
           texto novo aparece num flash antes da fada). A entrada
           continua suave. */
        if (mensagemCarta) {

            mensagemCarta.style.transition = "none";

            mensagemCarta.classList.remove(
                "carta-visivel"
            );

            void mensagemCarta.offsetWidth;

            mensagemCarta.style.transition = "";

        }


        atualizarCartaAberta();


        mostrarEstado(
            "mensagem"
        );


        animarFada();

    }


    /* =====================================================
       FRAMES DA FADA
    ====================================================== */

    const fadaAnimada =
        document.querySelector("#fadaAnimada");


    const framesFada = [

        "fada-01.png",
        "fada-02.png",
        "fada-03.png",
        "fada-04.png",
        "fada-05.png",
        "fada-06.png",
        "fada-07.png",
        "fada-08.png",
        "fada-09.png",
        "fada-10.png",
        "fada-11.png",
        "fada-12.png"

    ];


    /* =====================================================
       PRÉ-CARREGAR FRAMES
    ====================================================== */

    function carregarFramesFada() {

        framesFada.forEach(
            arquivo => {

                const imagem =
                    new Image();

                imagem.src =
                    arquivo;

            }
        );

    }


    /* =====================================================
       INICIAR FRAMES
    ====================================================== */

    function iniciarFramesFada() {

        if (!fadaAnimada) {
            return;
        }


        pararFramesFada();


        frameFada =
            0;


        fadaAnimada.src =
            framesFada[0];


        intervaloFada =
            setInterval(
                () => {

                    frameFada++;

                    if (
                        frameFada >=
                        framesFada.length
                    ) {

                        frameFada =
                            0;

                    }


                    fadaAnimada.src =
                        framesFada[
                            frameFada
                        ];

                },
                90
            );

    }


    /* =====================================================
       PARAR FRAMES
    ====================================================== */

    function pararFramesFada() {

        if (!intervaloFada) {
            return;
        }


        clearInterval(
            intervaloFada
        );


        intervaloFada =
            null;

    }


    /* =====================================================
       FADINHA DA FAIXA (CELULAR E PC)
       Voa no espaço entre o título e o globo, e o pó de
       fada escreve a palavra no idioma atual.
       A palavra NÃO tem data-i18n: ela é montada aqui,
       letra por letra, e segue o idioma escolhido.
       (Apelidos não se traduzem; "Eu te amo" sim.)
       Na ida ela escreve a palavra; na volta a palavra
       some (fadaPalavraSome), e as letras são reescritas
       na próxima ida, quando a animação da palavra
       completa um ciclo.
       Cada letra aparece quando o pó de fada (que voa
       com ela, no centro da fadinha) passa por cima
       dela: o voo é linear de 16 s e o atraso de cada
       letra é medido da posição real dela na faixa
       (vale para o celular e para o PC).
    ====================================================== */

    const fadaFaixa =
        document.querySelector("#fadaFaixa");

    const palavraFadaEl =
        document.querySelector("#fadaPalavra");


    const palavrasFada = {

        ko: "사랑해",
        pt: "Eu te amo",
        en: "I love you"

    };


    let intervaloFadaFaixa =
        null;

    let frameFadaFaixa =
        0;


    function renderizarPalavraFada() {

        if (!palavraFadaEl) {
            return;
        }


        const palavra =
            palavrasFada[idiomaAtual] ||
            palavrasFada.ko;


        palavraFadaEl.textContent = "";


        const letras =
            [...palavra];

        const spans = [];


        letras.forEach(
            (letra, indice) => {

                if (letra === " ") {

                    palavraFadaEl.appendChild(
                        document.createTextNode(
                            "\u00A0"
                        )
                    );

                    return;

                }


                const span =
                    document.createElement(
                        "span"
                    );

                span.textContent =
                    letra;

                palavraFadaEl.appendChild(
                    span
                );

                spans.push({
                    span,
                    indice
                });

            }
        );


        /* Cada letra aparece quando o pó de fada passa
           por cima dela. Voo linear de 16 s: ida de
           0 a 7,68 s, da esquerda 2% até 74% da faixa. */
        const faixaEl =
            document.querySelector(
                ".fada-faixa"
            );

        const vooEl =
            document.querySelector(
                ".fada-faixa-voo"
            );

        if (!faixaEl || !vooEl) {
            return;
        }


        const faixaRet =
            faixaEl.getBoundingClientRect();

        const larguraFaixa =
            faixaRet.width;

        if (!larguraFaixa) {
            return;
        }


        const deslocamentoPo =
            (vooEl.offsetWidth / 2) /
            larguraFaixa *
            100;

        const duracaoIda =
            0.48 * 16;


        spans.forEach(({ span }) => {

            const letraRet =
                span.getBoundingClientRect();

            const centroLetra =
                (letraRet.left + letraRet.width / 2 -
                    faixaRet.left) /
                larguraFaixa *
                100;

            const tempo =
                duracaoIda *
                (centroLetra - deslocamentoPo - 2) /
                72;

            const atraso =
                Math.max(0.1, tempo - 0.2);

            span.style.animationDelay =
                atraso.toFixed(2) +
                "s";

        });

    }


    function iniciarFramesFadaFaixa() {

        if (
            !fadaFaixa ||
            intervaloFadaFaixa
        ) {
            return;
        }


        frameFadaFaixa =
            0;


        fadaFaixa.src =
            framesFada[0];


        intervaloFadaFaixa =
            setInterval(
                () => {

                    frameFadaFaixa++;

                    if (
                        frameFadaFaixa >=
                        framesFada.length
                    ) {

                        frameFadaFaixa =
                            0;

                    }


                    fadaFaixa.src =
                        framesFada[
                            frameFadaFaixa
                        ];

                },
                90
            );

    }


    /* =====================================================
       LIMPAR ANIMAÇÃO
    ====================================================== */

    function limparAnimacaoMensagem() {

    tempoFada.forEach(
        tempo => clearTimeout(tempo)
    );

    tempoFada = [];

    pararFramesFada();

    if (fadaCena) {

        fadaCena.classList.remove(
            "viva"
        );

        fadaCena.classList.remove(
            "fada-saindo"
        );

    }

    if (fadaFala) {

        fadaFala.classList.remove(
            "visivel"
        );

    }

    if (mensagemCarta) {

        mensagemCarta.classList.remove(
            "carta-visivel"
        );

        mensagemCarta.scrollTop = 0;

    }

}
   

  /* =====================================================
   ANIMAÇÃO DA FADA + FALA
===================================================== */

function animarFada() {

    if (!fadaCena) {
        return;
    }


    animacaoMensagemId++;

    const idAtual =
        animacaoMensagemId;


    limparAnimacaoMensagem();


    void fadaCena.offsetWidth;


    iniciarFramesFada();


    fadaCena.classList.add(
        "viva"
    );


    /* =================================================
       1 — FADA CHEGA
    ================================================== */

    tempoFada.push(

        setTimeout(() => {

            if (
                idAtual !==
                animacaoMensagemId
            ) {
                return;
            }


            if (fadaFala) {

                fadaFala.classList.add(
                    "visivel"
                );

            }

        }, 3600)

    );


    /* =================================================
       2 — FADA COMEÇA A SAIR
    ================================================== */

    tempoFada.push(

        setTimeout(() => {

            if (
                idAtual !==
                animacaoMensagemId
            ) {
                return;
            }


            if (fadaFala) {

                fadaFala.classList.remove(
                    "visivel"
                );

            }


            if (fadaCena) {

                fadaCena.classList.add(
                    "fada-saindo"
                );

            }

        }, 5000)

    );


    /* =================================================
       3 — CARTA APARECE
    ================================================== */

    tempoFada.push(

        setTimeout(() => {

            if (
                idAtual !==
                animacaoMensagemId
            ) {
                return;
            }


            pararFramesFada();


            if (mensagemCarta) {

                mensagemCarta.classList.add(
                    "carta-visivel"
                );

            }

        }, 5750)

    );

}
   

    /* =====================================================
       PRÓXIMA MENSAGEM
    ====================================================== */

    function proximaMensagem() {

        if (!mensagensPais.length) {
            return;
        }


        /* VOLTAR AO GLOBO NA ULTIMA MENSAGEM: na ultima mensagem
           do pais, a seta de proxima volta para o globo em vez de
           voltar para a primeira mensagem. */
        if (
            indiceMensagem >=
            mensagensPais.length - 1
        ) {

            limparAnimacaoMensagem();

            mostrarEstado(
                "mural"
            );

            return;

        }


        indiceMensagem++;


        prepararMensagem();

    }


    /* =====================================================
       MENSAGEM ANTERIOR
    ====================================================== */

    function mensagemAnterior() {

        if (!mensagensPais.length) {
            return;
        }


        indiceMensagem--;


        if (
            indiceMensagem < 0
        ) {

            indiceMensagem =
                mensagensPais.length - 1;

        }


        prepararMensagem();

    }


    /* =====================================================
       BOTÕES VOLTAR
    ====================================================== */

    document
        .querySelectorAll("[data-voltar]")
        .forEach(botao => {

            botao.addEventListener(
                "click",
                evento => {

                    evento.preventDefault();

                    evento.stopPropagation();


                    const destino =
                        botao.getAttribute(
                            "data-voltar"
                        );


                    if (!destino) {
                        return;
                    }


                    limparAnimacaoMensagem();


                    mostrarEstado(
                        destino
                    );

                }
            );

        });


    /* =====================================================
       BOTÕES DA MENSAGEM
    ====================================================== */

    if (mensagemAnteriorBotao) {

        mensagemAnteriorBotao.addEventListener(
            "click",
            mensagemAnterior
        );

    }


    if (mensagemProximaBotao) {

        mensagemProximaBotao.addEventListener(
            "click",
            proximaMensagem
        );

    }


    /* =====================================================
       COORDENADAS DO GLOBO
    ====================================================== */

    async function carregarCoordenadas() {

        const resposta =
            await fetch(
                "https://countriesnow.space/api/v0.1/countries/positions"
            );


        if (!resposta.ok) {

            throw new Error(
                "Não foi possível carregar as coordenadas."
            );

        }


        const resultado =
            await resposta.json();


        if (
            !resultado ||
            !Array.isArray(
                resultado.data
            )
        ) {

            throw new Error(
                "Formato de coordenadas inválido."
            );

        }


        return resultado.data;

    }


    /* =====================================================
       ÍNDICE DAS COORDENADAS
    ====================================================== */

    function criarIndiceCoordenadas(dados) {

        const indice = {};


        let displayNames =
            null;


        try {

            displayNames =
                new Intl.DisplayNames(
                    ["pt-BR"],
                    {
                        type: "region"
                    }
                );

        } catch (error) {

            displayNames =
                null;

        }


        dados.forEach(item => {

            if (
                !item ||
                item.lat === undefined ||
                item.long === undefined
            ) {

                return;

            }


            const lat =
                Number(item.lat);


            const lng =
                Number(item.long);


            if (
                !Number.isFinite(lat) ||
                !Number.isFinite(lng)
            ) {

                return;

            }


            const coordenada = {
                lat,
                lng
            };


            if (item.name) {

                indice[
                    chavePais(item.name)
                ] =
                    coordenada;

            }


            if (item.iso2) {

                indice[
                    chavePais(item.iso2)
                ] =
                    coordenada;


                if (displayNames) {

                    try {

                        const nome =
                            displayNames.of(
                                item.iso2
                            );


                        if (nome) {

                            indice[
                                chavePais(nome)
                            ] =
                                coordenada;

                        }

                    } catch (error) {}

                }

            }

        });


        return indice;

    }


    /* =====================================================
       AJUSTAR GLOBO
    ====================================================== */

    function ajustarGlobo() {

        if (
            !mundoGlobo ||
            !globo
        ) {

            return;

        }


        const largura =
            globo.clientWidth;


        const altura =
            globo.clientHeight;


        if (
            largura <= 0 ||
            altura <= 0
        ) {

            return;

        }


        mundoGlobo
            .width(largura)
            .height(altura);


        const canvas =
            globo.querySelector(
                "canvas"
            );


        if (canvas) {

            canvas.style.width =
                "100%";

            canvas.style.height =
                "100%";

        }

    }


    /* =====================================================
       CRIAR GLOBO
    ====================================================== */

    async function criarGlobo() {

        if (!globo) {
            return;
        }


        if (
            typeof Globe !==
            "function"
        ) {

            console.error(
                "Globe.gl não foi carregado."
            );

            return;

        }


        globo.innerHTML =
            "";


        const largura =
            Math.max(
                globo.clientWidth,
                280
            );


        const altura =
            Math.max(
                globo.clientHeight,
                280
            );


        mundoGlobo =
            Globe()(globo)

                .width(
                    largura
                )

                .height(
                    altura
                )

                .backgroundColor(
                    "rgba(0,0,0,0)"
                )

                .globeImageUrl(
                    "https://unpkg.com/three-globe/example/img/earth-day.jpg"
                )

                .bumpImageUrl(
                    "https://unpkg.com/three-globe/example/img/earth-topology.png"
                )

                .showAtmosphere(
                    true
                )

                .atmosphereColor(
                    "#8fc9ff"
                )

                .atmosphereAltitude(
                    0.16
                );


        /* =================================================
           PONTOS
        ================================================== */

        mundoGlobo

            .pointsData([])

            .pointLat(
                "lat"
            )

            .pointLng(
                "lng"
            )

            .pointAltitude(
                0.02
            )

            .pointRadius(
                0
            )

            .pointColor(
                () =>
                    "rgba(0,0,0,0)"
            );


        /* =================================================
           MARCADORES
        ================================================== */

        mundoGlobo

            .htmlElementsData([])

            .htmlLat(
                "lat"
            )

            .htmlLng(
                "lng"
            )

            .htmlAltitude(
                0.025
            )

            .htmlElement(
                ponto => {

                    const marcador =
                        document.createElement(
                            "div"
                        );


                    marcador.className =
                        "globo-marcador";


                    const config =
                        CONFIG_GLOBO[
                            chavePais(
                                ponto.pais
                            )
                        ];


                    if (!config) {

                        return marcador;

                    }


                    /* =================================================
                       LINHA
                    ================================================== */

                    const linha =
                        document.createElement(
                            "div"
                        );


                    linha.className =
                        "globo-linha";


                    linha.style.setProperty(
                        "--linha-tamanho",
                        `${config.linha}px`
                    );


                    const angulo =
                        config.lado ===
                        "esquerda"
                            ? 180 +
                              config.angulo
                            : config.angulo;


                    linha.style.transform =
                        `rotate(${angulo}deg)`;


                    /* =================================================
                       LUZ
                    ================================================== */

                    const luz =
                        document.createElement(
                            "div"
                        );


                    luz.className =
                        "globo-luz";


                    /* =================================================
                       ETIQUETA
                    ================================================== */

                    const etiqueta =
                        document.createElement(
                            "div"
                        );


                    etiqueta.className =
                        `globo-etiqueta ${config.lado} ${chavePais(ponto.pais)}`;


                    etiqueta.style.setProperty(
                        "--offset-x",
                        `${config.offsetX}px`
                    );


                    etiqueta.style.setProperty(
                        "--offset-y",
                        `${config.offsetY}px`
                    );


                    /* =================================================
                       BANDEIRA
                    ================================================== */

                    const bandeira =
                        document.createElement(
                            "span"
                        );


                    bandeira.className =
                        "globo-bandeira";


                    bandeira.textContent =
                        config.bandeira;


                    /* =================================================
                       TEXTOS
                    ================================================== */

                    const textos =
                        document.createElement(
                            "div"
                        );


                    textos.className =
                        "globo-textos";


                    const nome =
                        document.createElement(
                            "div"
                        );


                    nome.className =
                        "globo-nome";


                    /* O nome no globo segue o idioma escolhido,
                       como todo o resto da página: PT usa o
                       nome em português, EN o nome em inglês,
                       KO o nome em coreano. */
                    nome.textContent = (
                        idiomaAtual === "ko"
                            ? config.ko
                            : idiomaAtual === "pt"
                                ? (nomePais(chavePais(ponto.pais)) || config.en)
                                : config.en
                    ).toUpperCase();


                    textos.appendChild(
                        nome
                    );


                    etiqueta.appendChild(
                        bandeira
                    );


                    etiqueta.appendChild(
                        textos
                    );


                    marcador.appendChild(
                        linha
                    );


                    marcador.appendChild(
                        luz
                    );


                    marcador.appendChild(
                        etiqueta
                    );


                    /* =================================================
                       CLIQUE
                    ================================================== */

                    marcador.addEventListener(
                        "click",
                        evento => {

                            evento.stopPropagation();


                            abrirPais(
                                ponto.pais
                            );

                        }
                    );


                    return marcador;

                }
            )

            .htmlElementVisibilityModifier(
                (
                    elemento,
                    visivel
                ) => {

                    elemento.style.opacity =
                        visivel
                            ? "1"
                            : "0";

                }
            )

            .htmlTransitionDuration(
                0
            );


        /* =================================================
           POSIÇÃO INICIAL
        ================================================== */

        mundoGlobo.pointOfView(
            {
                lat: 12,
                lng: -20,
                altitude: 2.35
            },
            0
        );


        /* =================================================
           CONTROLES
        ================================================== */

        const controles =
            mundoGlobo.controls();


        controles.enableZoom =
            false;


        controles.enablePan =
            false;


        /* O globo gira sozinho, como a Terra: uma volta
           lenta e contínua. Enquanto a pessoa arrasta o
           globo, a rotação pausa e volta sozinha depois
           de 3 segundos parada. */
        controles.autoRotate =
            true;


        controles.autoRotateSpeed =
            0.6;


        let temporizadorRotacao =
            null;


        controles.addEventListener(
            "start",
            () => {

                controles.autoRotate =
                    false;

                if (temporizadorRotacao) {

                    clearTimeout(
                        temporizadorRotacao
                    );

                    temporizadorRotacao =
                        null;

                }

            }
        );


        controles.addEventListener(
            "end",
            () => {

                if (temporizadorRotacao) {

                    clearTimeout(
                        temporizadorRotacao
                    );

                }

                temporizadorRotacao =
                    setTimeout(
                        () => {

                            controles.autoRotate =
                                true;

                            temporizadorRotacao =
                                null;

                        },
                        3000
                    );

            }
        );


        controles.enableDamping =
            true;


        /* =================================================
           REDIMENSIONAMENTO
        ================================================== */

        requestAnimationFrame(
            ajustarGlobo
        );


        setTimeout(
            ajustarGlobo,
            100
        );


        setTimeout(
            ajustarGlobo,
            500
        );


        window.addEventListener(
            "resize",
            ajustarGlobo
        );


        window.addEventListener(
            "orientationchange",
            () => {

                setTimeout(
                    ajustarGlobo,
                    250
                );

            }
        );


        /* =================================================
           COORDENADAS
        ================================================== */

        try {

            const dados =
                await carregarCoordenadas();


            indiceCoordenadasGlobo =
                criarIndiceCoordenadas(
                    dados
                );


            atualizarPontosGlobo();

        } catch (error) {

            console.error(
                "Erro ao carregar coordenadas:",
                error
            );

        }

    }


    /* =====================================================
       ATUALIZAR PONTOS
    ====================================================== */

    function atualizarPontosGlobo() {

        if (!mundoGlobo) {
            return;
        }


        let grupos =
            agruparPaises();

        /* Sem dados da API ainda: usa os países fixos. */
        if (Object.keys(grupos).length === 0) {
            grupos = {};
            Object.keys(PAISES_FIXOS).forEach(chave => {
                grupos[chave] = new Array(PAISES_FIXOS[chave]).fill({});
            });
        }


        const pontos = [];


        Object.keys(grupos)
            .forEach(pais => {

                let coordenada =
                    indiceCoordenadasGlobo[
                        chavePais(pais)
                    ];


                if (!coordenada) {

                    coordenada =
                        indiceCoordenadasGlobo[
                            chavePais(
                                nomePais(pais)
                            )
                        ];

                }


                if (!coordenada) {

                    console.warn(
                        "País sem coordenada:",
                        pais
                    );

                    return;

                }


                pontos.push({

                    pais,

                    lat:
                        coordenada.lat,

                    lng:
                        coordenada.lng,

                    quantidade:
                        grupos[pais].length

                });

            });


        mundoGlobo
            .pointsData(
                pontos
            )
            .htmlElementsData(
                pontos
            );


        requestAnimationFrame(
            ajustarGlobo
        );

    }


    /* =====================================================
       CARREGAR MENSAGENS
    ====================================================== */

    function carregarMensagens() {

        /* Ao tentar (de novo), esconde o aviso de erro
           enquanto carrega; se falhar, ele reaparece. */
        if (erro) {
            erro.hidden = true;
            erro.style.display = "none";
        }

        const callback =
            "dmMarcoMensagens_" +
            Date.now();


        const script =
            document.createElement(
                "script"
            );


        window[callback] =
            dados => {

                try {

                    if (
                        !dados ||
                        !Array.isArray(
                            dados.mensagens
                        )
                    ) {

                        throw new Error(
                            "Formato de dados inválido."
                        );

                    }


                    mensagens =
                        dados.mensagens.filter(
                            item =>
                                item &&
                                item.pais &&
                                textoMensagem(item)
                        );

                    /* Junta as mensagens do formulário atual
                       (data.json), sem duplicar as que a API
                       já trouxe (mesmo id). */
                    if (dadosFormulario && Array.isArray(dadosFormulario.mensagens_formulario)) {
                        const ids = new Set(mensagens.map(item => item.id));
                        dadosFormulario.mensagens_formulario.forEach(item => {
                            if (item && item.id && !ids.has(item.id)) {
                                mensagens.push({
                                    id: item.id,
                                    nome: item.nome,
                                    pais: item.pais,
                                    mensagem_original: item.mensagem_original,
                                    mensagem_pt: item.mensagem_pt,
                                    mensagem_en: item.mensagem_en,
                                    mensagem_coreano: item.mensagem_coreano,
                                    mensagem_ko: item.mensagem_ko
                                });
                                ids.add(item.id);
                            }
                        });
                    }


                    criarListaPaises();


                    atualizarProgresso();


                    atualizarPontosGlobo();


                    if (paisPendente) {

                        const pendente =
                            paisPendente;

                        paisPendente =
                            null;

                        abrirPais(pendente);

                    }


                    if (carregando) {

                        carregando.remove();

                    }


                    if (erro) {

                        erro.hidden =
                            true;

                        erro.style.display =
                            "none";

                    }

                } catch (error) {

                    console.error(
                        "Erro ao processar mensagens:",
                        error
                    );

                    tratarFalhaAPI();

                }


                delete window[callback];


                script.remove();

            };


        script.src =
            API_URL +
            "?callback=" +
            encodeURIComponent(
                callback
            );


        script.onerror =
            () => {

                console.error(
                    "Não foi possível acessar a API."
                );


                tratarFalhaAPI();


                delete window[callback];


                script.remove();

            };


        document.head.appendChild(
            script
        );

    }


    /* =====================================================
       FALHA DA API
    ====================================================== */

    function tratarFalhaAPI() {

        paisPendente =
            null;

        /* Sem API, mas com data.json: mostra pelo menos
           as mensagens do formulário atual. */
        if (dadosFormulario && Array.isArray(dadosFormulario.mensagens_formulario) && dadosFormulario.mensagens_formulario.length) {
            mensagens = dadosFormulario.mensagens_formulario.map(item => ({
                id: item.id,
                nome: item.nome,
                pais: item.pais,
                mensagem_original: item.mensagem_original,
                mensagem_pt: item.mensagem_pt,
                mensagem_en: item.mensagem_en,
                mensagem_coreano: item.mensagem_coreano,
                mensagem_ko: item.mensagem_ko
            }));
            criarListaPaises();
            atualizarProgresso();
            atualizarPontosGlobo();
            if (carregando) { carregando.remove(); }
            if (erro) { erro.hidden = true; erro.style.display = "none"; }
            mostrarEstado("mural");
            return;
        }


        if (carregando) {

            carregando.remove();

        }


        /*
         * NÃO esconder o globo.
         * Mostrar o aviso de erro com o botão
         * "Tentar novamente" — antes o erro era
         * escondido aqui e nunca aparecia.
         */

        if (erro) {

            erro.hidden =
                false;

            erro.style.display =
                "";

        }


        mostrarEstado(
            "mural"
        );

    }


    /* =====================================================
       TENTAR NOVAMENTE
    ====================================================== */

    if (tentarNovamente) {

        tentarNovamente.addEventListener(
            "click",
            () => {

                carregarMensagens();

            }
        );

    }


    /* =====================================================
       NAVEGAÇÃO — só na mensagem aberta
    ====================================================== */

    document
        .querySelectorAll(".mensagem-link")
        .forEach(link => {

            link.addEventListener("click", () => {

                /* O link Memórias agora leva à página. */

            });

        });


    /* =====================================================
       INICIALIZAÇÃO
    ====================================================== */

    aplicarIdioma();

    renderizarPalavraFada();

    /* Reescreve a palavra a cada volta da fadinha. */
    if (palavraFadaEl) {

        palavraFadaEl.addEventListener(
            "animationiteration",
            renderizarPalavraFada
        );

    }

    marcarBotaoIdioma();

    carregarFramesFada();

    iniciarFramesFadaFaixa();


    if (erro) {

        erro.hidden =
            true;

        erro.style.display =
            "none";

    }


    mostrarEstado(
        "mural"
    );


    /* Coordenadas fixas: o globo já sabe onde colocar os países. */
    COORDENADAS_FIXAS.forEach(item => {
        indiceCoordenadasGlobo[chavePais(item.name)] = {
            lat: item.lat,
            lng: item.lng
        };
    });


    criarGlobo();

    /* Marcadores imediatos (dados fixos); a API atualiza depois. */
    atualizarPontosGlobo();

    /* ---- DADOS DO FORMULÁRIO ATUAL (automação) ----
       Lê data.json (gerado pela automação) antes de
       carregar as mensagens. Se não carregar, segue
       só com a API que o site já usa. */
    try {
        const respostaDados = await fetch("data.json");
        if (respostaDados.ok) {
            dadosFormulario = await respostaDados.json();
        }
    } catch (erro) {
        /* Sem data.json: segue só com a API. */
    }

    carregarMensagens();

});
