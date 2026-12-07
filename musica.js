/* =====================================================
   MÚSICA DO SITE — instrumentais oficiais no YouTube,
   sem playlist e sem login. O YouTube toca a música
   inteira (o Spotify só tocava 30s sem login).
   Nas seções (Para Você, Mensagens, Memórias) a música
   toca com o botão ♫. Na página inicial (index.html),
   que não tem o ícone, a música toca sozinha.
   O player fica fora da tela: não aparece nada.
   Sem áudio hospedado no site.
   ====================================================== */
(function () {

    /* We Like 2 Party e Fantastic Baby (BigBang),
       instrumentais oficiais. */
    var VIDEOS = [
        "mi9omICnfTs",
        "2_rLutXzoPY"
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


    /* ---------- player fora da tela (não aparece) ---------- */

    var quadro = document.createElement("div");
    quadro.id = "youtube-player";
    quadro.setAttribute("aria-hidden", "true");
    quadro.style.cssText = [
        "position: fixed;",
        "width: 320px;",
        "height: 180px;",
        "left: -9999px;",
        "top: 0;",
        "overflow: hidden;"
    ].join(" ");
    document.body.appendChild(quadro);


    var tocando = false;
    var player = null;
    var videoAtual = 0;
    /* A usuária tocou no ♫ antes do player ficar pronto. */
    var querTocar = false;


    function atualizarBotao() {
        if (!botao) return;
        botao.classList.toggle("tocando", tocando);
        botao.setAttribute(
            "aria-label",
            tocando ? "Pausar música" : "Tocar música"
        );
    }


    /* Toca a música (usado pelo autoplay e pelo ♫).
       Não marca tocando=true aqui: só o evento PLAYING
       do player confirma que a música realmente começou.
       Marcar antes disso travava o autoplay na primeira
       visita, quando o navegador bloqueia o som. */
    function tocar() {
        if (!player || !player.playVideo) return;
        player.playVideo();
        atualizarBotao();
    }


    function alternar() {
        /* Player ainda não pronto: guarda o pedido e
           toca assim que ele ficar pronto. */
        if (!player || !player.playVideo) {
            querTocar = !querTocar;
            tocando = querTocar;
            atualizarBotao();
            return;
        }

        if (tocando) {
            player.pauseVideo();
            tocando = false;
        } else {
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
        if (!player || !player.pauseVideo || !tocando) return;
        player.pauseVideo();
        tocando = false;
        atualizarBotao();
    };


    /* ---------- API de iframe do YouTube ---------- */

    window.onYouTubeIframeAPIReady = function () {
        player = new YT.Player(quadro, {
            width: "320",
            height: "180",
            videoId: VIDEOS[0],
            playerVars: {
                autoplay: 0,
                controls: 0,
                disablekb: 1,
                fs: 0,
                modestbranding: 1,
                rel: 0
            },
            events: {
                onReady: function () {
                    /* Ela já tinha tocado no ♫ antes
                       do player ficar pronto. */
                    if (querTocar) {
                        tocar();
                        return;
                    }

                    /* Página inicial: tenta tocar sozinha.
                       Se o navegador bloquear (ainda não
                       houve toque na página), a música
                       começa no primeiro toque. */
                    if (autoplay) {
                        tocar();

                        var comecarNoToque = function () {
                            /* Um toque real é gesto do usuário,
                               então o play é permitido: toca
                               mesmo se o autoplay tinha falhado. */
                            tocar();
                            document.removeEventListener(
                                "pointerdown", comecarNoToque
                            );
                            document.removeEventListener(
                                "touchstart", comecarNoToque
                            );
                        };

                        document.addEventListener(
                            "pointerdown", comecarNoToque
                        );
                        document.addEventListener(
                            "touchstart", comecarNoToque
                        );
                    }
                },
                onStateChange: function (evento) {
                    /* 0 = terminou, 1 = tocando, 2 = pausado. */
                    if (evento.data === YT.PlayerState.ENDED) {
                        videoAtual = (videoAtual + 1) % VIDEOS.length;
                        player.loadVideoById(VIDEOS[videoAtual]);
                        tocando = true;
                        atualizarBotao();
                        return;
                    }

                    if (evento.data === YT.PlayerState.PLAYING) {
                        tocando = true;
                    } else if (evento.data === YT.PlayerState.PAUSED) {
                        tocando = false;
                    }

                    atualizarBotao();
                },
                onError: function () {
                    /* Autoplay bloqueado ou erro do player:
                       marca como parado para o primeiro
                       toque poder tentar de novo. */
                    tocando = false;
                    atualizarBotao();
                }
            }
        });
    };


    var s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    document.head.appendChild(s);

})();
