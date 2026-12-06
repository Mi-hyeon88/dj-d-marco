/* =====================================================
   MÚSICA DO SITE — playlist instrumental no Spotify
   ("D.Marco Instrumental": Beautiful goodbye, Love from
   a Real Heart, If You). O botão ♫ liga e desliga.
   O player do Spotify fica numa barra que desliza de
   baixo quando toca; sem áudio hospedado no site.
   ====================================================== */
(function () {

    var PLAYLIST_URI = "spotify:playlist:74ib4KdWZGby8vswCR1JTo";

    var botao = document.querySelector(
        ".inicio-musica, .mensagens-musica, .memorias-musica"
    );

    if (!botao) return;


    /* ---------- estilo da barra e do botão tocando ---------- */

    var estilo = document.createElement("style");

    estilo.textContent = [
        "#spotify-player-bar {",
        "    position: fixed;",
        "    left: 50%;",
        "    transform: translateX(-50%);",
        "    bottom: -140px;",
        "    z-index: 9999;",
        "    width: min(420px, 94vw);",
        "    transition: bottom .35s ease;",
        "}",
        "#spotify-player-bar.visivel {",
        "    bottom: 12px;",
        "}",
        "#spotify-player-bar iframe {",
        "    border: 0;",
        "    border-radius: 12px;",
        "    display: block;",
        "}",
        ".inicio-musica.tocando,",
        ".mensagens-musica.tocando,",
        ".memorias-musica.tocando {",
        "    color: #ffd700;",
        "    text-shadow: 0 0 12px rgba(255, 215, 0, .8);",
        "}"
    ].join("\n");

    document.head.appendChild(estilo);


    /* ---------- barra do player (fora da tela até tocar) ---------- */

    var barra = document.createElement("div");
    barra.id = "spotify-player-bar";
    document.body.appendChild(barra);


    var tocando = false;
    var controller = null;


    function atualizarBotao() {
        botao.classList.toggle("tocando", tocando);
        botao.setAttribute(
            "aria-label",
            tocando ? "Pausar música" : "Tocar música"
        );
    }


    function mostrarBarra(mostrar) {
        barra.classList.toggle("visivel", mostrar);
    }


    function alternar() {
        if (!controller) return;

        if (tocando) {
            controller.pause();
            tocando = false;
            mostrarBarra(false);
        } else {
            controller.play();
            tocando = true;
            mostrarBarra(true);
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
        mostrarBarra(false);
        atualizarBotao();
    };


    /* ---------- API de iframe do Spotify ---------- */

    function criarControlador(IFrameAPI) {
        IFrameAPI.createController(barra, {
            uri: PLAYLIST_URI,
            width: "100%",
            height: 80
        }, function (c) {
            controller = c;

            /* Sincroniza o botão se a pausa vier do
               próprio player (ou a faixa terminar). */
            c.addListener("playback_update", function (e) {
                if (
                    e && e.data &&
                    typeof e.data.isPaused === "boolean"
                ) {
                    tocando = !e.data.isPaused;
                    mostrarBarra(tocando);
                    atualizarBotao();
                }
            });
        });
    }


    window.onSpotifyIframeApiReady = function (IFrameAPI) {
        criarControlador(IFrameAPI);
    };

    var s = document.createElement("script");
    s.src = "https://open.spotify.com/embed/iframe-api/v1";
    s.async = true;
    document.head.appendChild(s);

})();
