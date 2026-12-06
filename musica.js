/* =====================================================
   MÚSICA DO SITE — instrumentais no Spotify, sem
   playlist. As músicas tocam direto no site (sem
   abrir o Spotify), só com o botão ♫.
   O player fica fora da tela: não aparece nenhuma
   barrinha. Sem áudio hospedado no site.
   ====================================================== */
(function () {

    /* We Like 2 Party e Fantastic Baby (BigBang),
       versões instrumentais (Piano Dreamers). */
    var FAIXAS = [
        "spotify:track:7HW3Zhzy28koR5wUY96KCh",
        "spotify:track:3NP98W4OQaPdu0tgoW7NvA"
    ];

    var botao = document.querySelector(
        ".inicio-musica, .mensagens-musica, .memorias-musica"
    );

    if (!botao) return;


    /* ---------- estilo do botão tocando ---------- */

    var estilo = document.createElement("style");

    estilo.textContent = [
        ".inicio-musica.tocando,",
        ".mensagens-musica.tocando,",
        ".memorias-musica.tocando {",
        "    color: #ffd700;",
        "    text-shadow: 0 0 12px rgba(255, 215, 0, .8);",
        "}"
    ].join("\n");

    document.head.appendChild(estilo);


    /* ---------- player fora da tela (não aparece) ---------- */

    var quadro = document.createElement("div");
    quadro.id = "spotify-player";
    quadro.setAttribute("aria-hidden", "true");
    quadro.style.cssText = [
        "position: fixed;",
        "width: 300px;",
        "height: 80px;",
        "left: -9999px;",
        "top: 0;",
        "overflow: hidden;"
    ].join(" ");
    document.body.appendChild(quadro);


    var tocando = false;
    var controller = null;
    var faixaAtual = 0;


    function atualizarBotao() {
        botao.classList.toggle("tocando", tocando);
        botao.setAttribute(
            "aria-label",
            tocando ? "Pausar música" : "Tocar música"
        );
    }


    function tocarFaixa(indice) {
        faixaAtual = indice;
        if (!controller) return;
        controller.loadUri(FAIXAS[faixaAtual]);
        controller.play();
        tocando = true;
        atualizarBotao();
    }


    function proximaFaixa() {
        tocarFaixa((faixaAtual + 1) % FAIXAS.length);
    }


    function alternar() {
        if (!controller) return;

        if (tocando) {
            controller.pause();
            tocando = false;
        } else {
            controller.play();
            tocando = true;
        }

        atualizarBotao();
    }


    botao.addEventListener("click", alternar);


    /* Pausa a música de fora (a galeria de vídeos chama
       quando um vídeo abre, para não misturar os sons). */
    window.pausarMusicaSite = function () {
        if (!controller || !tocando) return;
        controller.pause();
        tocando = false;
        atualizarBotao();
    };


    /* ---------- API de iframe do Spotify ---------- */

    window.onSpotifyIframeApiReady = function (IFrameAPI) {
        IFrameAPI.createController(quadro, {
            uri: FAIXAS[0],
            width: 300,
            height: 80
        }, function (c) {
            controller = c;

            /* Quando a faixa termina, toca a próxima
               (e volta para a primeira no fim). */
            c.addListener("playback_update", function (e) {
                if (!e || !e.data) return;

                var pausado = e.data.isPaused;
                var posicao = e.data.position || 0;
                var duracao = e.data.duration || 0;

                if (!tocando) return;

                /* Faixa terminou: pausado e no fim. */
                if (
                    pausado && duracao > 0 &&
                    posicao >= duracao - 2
                ) {
                    proximaFaixa();
                    return;
                }

                tocando = !pausado;
                atualizarBotao();
            });
        });
    };


    var s = document.createElement("script");
    s.src = "https://open.spotify.com/embed/iframe-api/v1";
    s.async = true;
    document.head.appendChild(s);

})();
