/* =====================================================
   MÚSICA DO SITE — VERSÃO COM ÁUDIO LOCAL (SEM YOUTUBE,
   SEM PROPAGANDA)
   -----------------------------------------------------
   NO AR desde 2026-12-08: os 4 arquivos comprados no
   iTunes estão na pasta `audio/` do site. O botão ♫ e a
   continuidade entre páginas continuam iguais, porque
   a chave salva (musicaDMarco) é a mesma do player
   antigo do YouTube.

   REGRA DA MÚSICA (aprovada 2026-12-13): a página
   inicial só começa com música na PRIMEIRA visita.
   Depois que a pessoa escolhe no ♫ (ligada/desligada),
   a escolha persiste entre páginas — inclusive ao
   voltar para a inicial: se ela desligou, NÃO toca.

   As 4 faixas compradas no iTunes (voz, exceto a última):
   1. We Like 2 Party — BIGBANG
   2. Fantastic Baby — BIGBANG
   3. VVS (feat. JUSTHIS) — MIRANI
   4. G+Jus Freestyle (Instrumental) — JUSTHIS
   ====================================================== */
(function () {

    /* Arquivos comprados no iTunes são .m4a. Se chegarem
       como .mp3, trocar só a extensão aqui. */
    var FAIXAS = [
        { src: "audio/we-like-2-party.m4a", titulo: "We Like 2 Party — BIGBANG" },
        { src: "audio/fantastic-baby.m4a", titulo: "Fantastic Baby — BIGBANG" },
        { src: "audio/vvs.m4a", titulo: "VVS (feat. JUSTHIS) — MIRANI" },
        { src: "audio/g-jus-freestyle-instrumental.m4a", titulo: "G+Jus Freestyle (Instrumental) — JUSTHIS" }
    ];

    var botao = document.querySelector(
        ".inicio-musica, .mensagens-musica, .memorias-musica, .agradecimento-musica"
    );

    /* Na página inicial não há botão ♫: é a página do
       autoplay — mas só na primeira visita (ver regra
       da escolha salva, abaixo). */
    var autoplay = !botao;


    /* ---------- estilo do botão tocando ---------- */

    var estilo = document.createElement("style");

    estilo.textContent = [
        ".inicio-musica.tocando,",
        ".mensagens-musica.tocando,",
        ".memorias-musica.tocando,",
        ".agradecimento-musica.tocando {",
        "    color: #ffd700;",
        "    text-shadow: 0 0 12px rgba(255, 215, 0, .8);",
        "}"
    ].join("\n");

    document.head.appendChild(estilo);


    /* ---------- player de áudio local (não aparece) ---------- */

    var audio = document.createElement("audio");
    audio.preload = "auto";
    audio.setAttribute("aria-hidden", "true");
    audio.style.display = "none";
    document.body.appendChild(audio);


    var tocando = false;
    var faixaAtual = 0;
    /* A usuária tocou no ♫ antes do áudio ficar pronto. */
    var querTocar = false;
    /* A usuária pausou de propósito no ♫ (ou um vídeo pausou
       a música): um toque na tela NÃO pode retomar sozinho.
       Sem isso, tocar num link de navegação depois de pausar
       fazia a música voltar e a pausa não valia na outra
       página. */
    var pausadoPeloUsuario = false;


    /* ---------- continuar de onde parou ---------- */

    /* Mesma chave do player do YouTube (musicaDMarco), para
       a posição salva continuar valendo na troca: a página
       seguinte retoma a mesma faixa, do mesmo ponto.
       A ESCOLHA da pessoa no ♫ fica numa chave própria
       (musicaDMarcoEscolha: "ligada"/"desligada") e vale
       para todas as páginas, inclusive a inicial. Pausar
       por vídeo NÃO muda a escolha. */
    var CHAVE_ESTADO = "musicaDMarco";
    var CHAVE_ESCOLHA = "musicaDMarcoEscolha";

    function lerEscolha() {
        try {
            var escolha = localStorage.getItem(CHAVE_ESCOLHA);
            return (escolha === "ligada" || escolha === "desligada")
                ? escolha : null;
        } catch (e) {
            return null;
        }
    }

    function salvarEscolha(escolha) {
        try {
            localStorage.setItem(CHAVE_ESCOLHA, escolha);
        } catch (e) { /* armazenamento indisponível */ }
    }

    function lerEstado() {
        try {
            var salvo = JSON.parse(
                localStorage.getItem(CHAVE_ESTADO) || "null"
            );
            if (!salvo || typeof salvo !== "object") return null;
            if (
                typeof salvo.video !== "number" ||
                salvo.video < 0 ||
                salvo.video >= FAIXAS.length
            ) return null;
            return salvo;
        } catch (e) {
            return null;
        }
    }

    function salvarEstado() {
        try {
            localStorage.setItem(CHAVE_ESTADO, JSON.stringify({
                video: faixaAtual,
                tempo: Math.max(0, audio.currentTime || 0),
                tocando: tocando,
                /* Intenção de tocar: distingue "autoplay
                   bloqueado pelo navegador" (queria tocar)
                   de "pausada de propósito" (não queria). */
                querTocar: intencaoTocar
            }));
        } catch (e) { /* armazenamento indisponível */ }
    }

    var estadoSalvo = lerEstado();
    if (estadoSalvo) {
        faixaAtual = estadoSalvo.video;
    }
    var tempoSalvo = estadoSalvo ? (estadoSalvo.tempo || 0) : 0;
    var escolhaSalva = lerEscolha();

    /* Retomar ou não, nesta ordem:
       1. Escolha no ♫ manda: ligada retoma em qualquer
          página (inclusive a inicial), desligada não
          toca em nenhuma.
       2. Sem escolha ainda: segue a intenção salva
          (estava tocando ou o autoplay foi bloqueado).
          Quem pausou antes desta regra também fica sem
          música ao voltar, porque o estado salvo diz
          que não estava tocando.
       3. Primeira visita (nada salvo): a inicial começa
          com música; as outras páginas esperam o ♫. */
    var retomar;
    if (escolhaSalva === "ligada") {
        retomar = true;
    } else if (escolhaSalva === "desligada") {
        retomar = false;
    } else if (estadoSalvo) {
        retomar = !!(
            estadoSalvo.querTocar !== undefined
                ? estadoSalvo.querTocar
                : estadoSalvo.tocando
        );
    } else {
        retomar = autoplay;
    }

    /* Intenção atual de tocar (salva junto do estado). */
    var intencaoTocar = retomar;

    /* Se não é para retomar e já houve visita, um toque
       na tela também não pode ligar a música sozinho. */
    if (!retomar && (escolhaSalva === "desligada" || estadoSalvo)) {
        pausadoPeloUsuario = true;
    }

    /* Salva a posição de 5 em 5 segundos e na saída
       da página (é o momento da troca de página). */
    setInterval(salvarEstado, 5000);
    window.addEventListener("pagehide", salvarEstado);


    /* Leitura do estado para depuração (console). */
    window.musicaSite = {
        estado: function () {
            return {
                faixa: FAIXAS[faixaAtual].titulo,
                tempo: audio.currentTime || 0,
                tocando: tocando
            };
        }
    };


    function atualizarBotao() {
        if (!botao) return;
        botao.classList.toggle("tocando", tocando);
        botao.setAttribute(
            "aria-label",
            tocando ? "Pausar música" : "Tocar música"
        );
    }


    function carregarFaixa(indice, tempo) {
        faixaAtual = indice;
        audio.src = FAIXAS[faixaAtual].src;
        if (tempo > 0) {
            var irPara = tempo;
            var aoCarregar = function () {
                try {
                    if (irPara < (audio.duration || irPara + 1)) {
                        audio.currentTime = irPara;
                    }
                } catch (e) { /* tempo indisponível */ }
                audio.removeEventListener("loadedmetadata", aoCarregar);
            };
            audio.addEventListener("loadedmetadata", aoCarregar);
        }
        audio.load();
    }


    /* Toca a música (usado pelo autoplay e pelo ♫).
       Não marca tocando=true aqui: só o evento PLAYING
       confirma que a música realmente começou. */
    function tocar() {
        var tentativa = audio.play();
        if (tentativa && tentativa.catch) {
            /* Autoplay bloqueado: o primeiro toque na
               página tenta de novo (ver abaixo). */
            tentativa.catch(function () {
                tocando = false;
                atualizarBotao();
            });
        }
        atualizarBotao();
    }


    function alternar() {
        if (!audio.src) {
            querTocar = !querTocar;
            tocando = querTocar;
            pausadoPeloUsuario = !querTocar;
            intencaoTocar = querTocar;
            salvarEscolha(querTocar ? "ligada" : "desligada");
            atualizarBotao();
            return;
        }

        if (tocando) {
            audio.pause();
            tocando = false;
            pausadoPeloUsuario = true;
            intencaoTocar = false;
            /* Escolha dela: desligada vale para todas as
               páginas, inclusive voltar para a inicial. */
            salvarEscolha("desligada");
        } else {
            pausadoPeloUsuario = false;
            intencaoTocar = true;
            salvarEscolha("ligada");
            tocar();
        }

        atualizarBotao();
        salvarEstado();
    }


    if (botao) {
        botao.addEventListener("click", alternar);
    }


    /* Pausa a música de fora (a galeria de vídeos chama
       quando um vídeo abre, para não misturar os sons). */
    window.pausarMusicaSite = function () {
        if (!tocando) return;
        audio.pause();
        tocando = false;
        pausadoPeloUsuario = true;
        /* Pausa por vídeo não é escolha no ♫: a preferência
           salva (ligada/desligada) não muda. Nesta página a
           música fica pausada até o ♫, como antes. */
        intencaoTocar = false;
        atualizarBotao();
    };


    /* Se o navegador bloquear o som, a música começa no
       primeiro toque: um toque real é gesto do usuário,
       então o play é permitido.
       O ouvinte NÃO se remove: se ela sair e voltar (o
       navegador pode restaurar a página do cache), qualquer
       toque precisa desmutar de novo. Mas ele NUNCA retoma
       uma música pausada de propósito: se ela pausou no ♫
       (ou um vídeo pausou), só o ♫ liga de novo. */
    function registrarComecarNoToque() {
        var comecarNoToque = function () {
            if (audio.muted) {
                audio.muted = false;
            }
            if (
                audio.paused &&
                !pausadoPeloUsuario &&
                intencaoTocar &&
                lerEscolha() !== "desligada"
            ) {
                tocar();
            }
        };

        document.addEventListener(
            "pointerdown", comecarNoToque
        );
        document.addEventListener(
            "touchstart", comecarNoToque
        );
    }


    /* Se a página voltar do cache do navegador (botão
       voltar), o áudio pode estar parado: tenta retomar
       — mas só se a intenção/escolha for tocar. Se ela
       desligou no ♫, voltar para a inicial NÃO toca. */
    window.addEventListener("pageshow", function (evento) {
        if (
            evento.persisted &&
            audio.paused &&
            intencaoTocar &&
            !pausadoPeloUsuario &&
            lerEscolha() !== "desligada"
        ) {
            tocar();
        }
    });


    /* ---------- eventos do áudio ---------- */

    audio.addEventListener("ended", function () {
        intencaoTocar = true;
        faixaAtual = (faixaAtual + 1) % FAIXAS.length;
        carregarFaixa(faixaAtual, 0);
        tocar();
        tocando = true;
        atualizarBotao();
        salvarEstado();
    });

    audio.addEventListener("playing", function () {
        tocando = true;
        atualizarBotao();
        salvarEstado();
    });

    audio.addEventListener("pause", function () {
        tocando = false;
        atualizarBotao();
        salvarEstado();
    });

    audio.addEventListener("error", function () {
        /* Arquivo ausente ou inválido: não trava o site,
           só marca como parado para o ♫ poder tentar. */
        tocando = false;
        atualizarBotao();
    });


    /* ---------- início ---------- */

    carregarFaixa(faixaAtual, tempoSalvo);

    /* Página inicial: tenta tocar COM SOM desde o início.
       O navegador libera o som se a visitante já usou o
       site antes (é o caso dela); se bloquear, o primeiro
       toque tenta de novo (ver registrarComecarNoToque).
       Não começar no mudo: o mudo era só para o anúncio
       do YouTube, que não existe mais. */

    if (retomar) {
        tocar();
        registrarComecarNoToque();
    }
    /* Sem retomar: deixa a mesma faixa no mesmo ponto,
       sem tocar — escolha desligada, pausa anterior ou
       primeira visita fora da inicial (espera o ♫). */

    if (querTocar) {
        tocar();
    }

})();
