/* =====================================================
   MÚSICA DO SITE — instrumentais oficiais no YouTube,
   sem playlist e sem login. O YouTube toca a música
   inteira (o Spotify só tocava 30s sem login).
   Nas seções (Para Você, Mensagens, Memórias) a música
   toca com o botão ♫. Na página inicial (index.html),
   que não tem o ícone, a música toca sozinha.
   O player fica fora da tela: não aparece nada.
   Sem áudio hospedado no site.
   A música continua de onde parou ao trocar de página:
   a posição (música, tempo e se estava tocando) fica
   salva e a página seguinte retoma do mesmo ponto.
   Na página inicial a música sempre começa tocando,
   mesmo que tenha sido pausada antes.
   Limites do YouTube: o anúncio pré-roll pode atrasar o início e
   zerar a posição ao trocar de página. Por isso a página inicial
   começa com o som no mudo (o anúncio toca em segundo plano) e o
   som volta no primeiro toque; e, ao trocar de página, a posição
   é verificada e corrigida assim que a música estiver tocando.
   ====================================================== */
(function () {

    /* We Like 2 Party e Fantastic Baby (BigBang) e
       VVS (Mirani, MUNCHMAN, Khundi Panda, MUSHVENOM),
       instrumentais oficiais. */
    var VIDEOS = [
        "mi9omICnfTs",
        "2_rLutXzoPY",
        "-6hQExoxtO8"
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

    /* Retomada da posição ao trocar de página: o anúncio do
       YouTube pode zerar a posição. Enquanto retomarPosicao
       for verdadeiro, a posição é verificada e corrigida
       assim que a música estiver tocando. */
    var retomarPosicao = false;
    var verificadorPosicao = null;


    /* ---------- continuar de onde parou ---------- */

    /* Cada página é um documento novo e o player morria
       junto, então a música recomeçava do zero. Agora a
       posição (música, tempo e se estava tocando) fica
       salva e a página seguinte retoma do mesmo ponto.
       Na troca há só a pausa curta do carregamento da
       página nova. Se estava pausada, continua pausada. */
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
                salvo.video >= VIDEOS.length
            ) return null;
            return salvo;
        } catch (e) {
            return null;
        }
    }

    function salvarEstado() {
        if (!player || !player.getCurrentTime) return;
        try {
            localStorage.setItem(CHAVE_ESTADO, JSON.stringify({
                video: videoAtual,
                tempo: Math.max(0, player.getCurrentTime() || 0),
                tocando: tocando
            }));
        } catch (e) { /* armazenamento indisponível */ }
    }

    var estadoSalvo = lerEstado();
    if (estadoSalvo) {
        videoAtual = estadoSalvo.video;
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

    retomarPosicao = retomar && tempoSalvo > 5;

    /* Salva a posição de 5 em 5 segundos e na saída
       da página (é o momento da troca de página). */
    setInterval(salvarEstado, 5000);
    window.addEventListener("pagehide", salvarEstado);


    /* Leitura do estado para depuração (console). */
    window.musicaSite = {
        estado: function () {
            return {
                video: VIDEOS[videoAtual],
                tempo: player && player.getCurrentTime
                    ? player.getCurrentTime() : 0,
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


    /* Se o navegador bloquear o som, a música começa no
       primeiro toque: um toque real é gesto do usuário,
       então o play é permitido. */
    function registrarComecarNoToque() {
        var comecarNoToque = function () {
            if (player && player.unMute) {
                player.unMute();
            }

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


    /* Verifica a posição por até 1 minuto: se a música estiver
       tocando mas longe do ponto salvo (o anúncio zerou a posição),
       volta para o ponto salvo. */
    function iniciarVerificadorPosicao() {
        if (!retomarPosicao || verificadorPosicao) return;

        var tentativas = 0;
        verificadorPosicao = setInterval(function () {
            tentativas++;

            if (!player || !player.getCurrentTime || tentativas > 30) {
                clearInterval(verificadorPosicao);
                verificadorPosicao = null;
                retomarPosicao = false;
                return;
            }

            var tempoAtual = player.getCurrentTime() || 0;

            if (tempoAtual >= tempoSalvo - 5) {
                clearInterval(verificadorPosicao);
                verificadorPosicao = null;
                retomarPosicao = false;
                return;
            }

            if (
                player.getPlayerState &&
                player.getPlayerState() === YT.PlayerState.PLAYING
            ) {
                player.seekTo(tempoSalvo, true);
            }
        }, 2000);
    }

    function pararVerificadorPosicao() {
        if (verificadorPosicao) {
            clearInterval(verificadorPosicao);
            verificadorPosicao = null;
        }

        retomarPosicao = false;
    }


    /* ---------- API de iframe do YouTube ---------- */

    window.onYouTubeIframeAPIReady = function () {
        player = new YT.Player(quadro, {
            width: "320",
            height: "180",
            videoId: VIDEOS[videoAtual],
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
                    /* Página inicial: começa com o som no mudo para
                       o anúncio tocar em segundo plano. O som volta
                       no primeiro toque. */
                    if (autoplay) {
                        player.mute();
                    }

                    /* Ela já tinha tocado no ♫ antes
                       do player ficar pronto. */
                    if (querTocar) {
                        tocar();
                        return;
                    }

                    /* Tinha música na página anterior:
                       retoma a mesma, do mesmo ponto. */
                    if (estadoSalvo) {
                        if (retomar) {
                            player.loadVideoById(
                                VIDEOS[videoAtual], tempoSalvo
                            );
                            tocar();
                            registrarComecarNoToque();
                        } else {
                            /* Estava pausada: deixa a mesma
                               música no mesmo ponto, sem tocar. */
                            player.cueVideoById(
                                VIDEOS[videoAtual], tempoSalvo
                            );
                        }
                        return;
                    }

                    /* Página inicial: tenta tocar sozinha.
                       Se o navegador bloquear (ainda não
                       houve toque na página), a música
                       começa no primeiro toque. */
                    if (autoplay) {
                        tocar();
                        registrarComecarNoToque();
                    }
                },
                onStateChange: function (evento) {
                    /* 0 = terminou, 1 = tocando, 2 = pausado. */
                    if (evento.data === YT.PlayerState.ENDED) {
                        pararVerificadorPosicao();
                        videoAtual = (videoAtual + 1) % VIDEOS.length;
                        player.loadVideoById(VIDEOS[videoAtual]);
                        tocando = true;
                        atualizarBotao();
                        salvarEstado();
                        return;
                    }

                    if (evento.data === YT.PlayerState.PLAYING) {
                        tocando = true;
                        iniciarVerificadorPosicao();
                    } else if (evento.data === YT.PlayerState.PAUSED) {
                        tocando = false;
                    }

                    atualizarBotao();
                    salvarEstado();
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
