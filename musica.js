/* =====================================================
   MÚSICA DO SITE — VERSÃO COM ÁUDIO LOCAL (SEM YOUTUBE,
   SEM PROPAGANDA)
   -----------------------------------------------------
   NO AR desde 2026-12-08: os 4 arquivos comprados no
   iTunes estão na pasta `audio/` do site. O botão ♫, a
   continuidade entre páginas e a regra da inicial
   (sempre começa com música) continuam iguais, porque
   a chave salva (musicaDMarco) é a mesma do player
   antigo do YouTube.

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

    /* Na página inicial não há botão ♫: a música
       toca sozinha (autoplay). */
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
       seguinte retoma a mesma faixa, do mesmo ponto. Se
       estava pausada, continua pausada. Na página inicial
       a música sempre começa tocando, mesmo que tenha sido
       pausada antes. */
    var CHAVE_ESTADO = "musicaDMarco";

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
                tocando: tocando
            }));
        } catch (e) { /* armazenamento indisponível */ }
    }

    var estadoSalvo = lerEstado();
    if (estadoSalvo) {
        faixaAtual = estadoSalvo.video;
    }
    var tempoSalvo = estadoSalvo ? (estadoSalvo.tempo || 0) : 0;
    /* Estava tocando quando saiu da página: retoma. */
    var retomar = !!(estadoSalvo && estadoSalvo.tocando);

    /* Página inicial: sempre começa com a música,
       mesmo que tenha sido pausada antes. Nas outras
       páginas, a escolha de pausar continua valendo. */
    if (autoplay) {
        retomar = true;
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
            atualizarBotao();
            return;
        }

        if (tocando) {
            audio.pause();
            tocando = false;
            pausadoPeloUsuario = true;
        } else {
            pausadoPeloUsuario = false;
            tocar();
        }

        atualizarBotao();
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
            if (audio.paused && !pausadoPeloUsuario) {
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
       na inicial. O som volta no próximo toque. */
    window.addEventListener("pageshow", function (evento) {
        if (evento.persisted && autoplay && audio.paused) {
            tocar();
        }
    });


    /* ---------- eventos do áudio ---------- */

    audio.addEventListener("ended", function () {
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
    } else if (estadoSalvo) {
        /* Estava pausada: deixa a mesma faixa no mesmo
           ponto, sem tocar. */
    } else if (autoplay) {
        tocar();
        registrarComecarNoToque();
    }

    if (querTocar) {
        tocar();
    }

})();
