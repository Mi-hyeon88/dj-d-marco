document.addEventListener("DOMContentLoaded", () => {

    const idiomas = {

    ko: {
        pagina: "환영합니다",

        idioma: "언어",

        convite: {
            titulo: "<span class=\"marco\">마르코</span>와 함께한<br>추억을 남기고<br>싶으신가요?",
            subtitulo: "사이트 안에<br>특별한 공간이<br>있어요."
        },

        cards: [
            {
                titulo: "당신을 위해",
                texto: "모든 것은 여기에서 시작됩니다. 이 공간의 의미입니다."
            },
            {
                titulo: "메시지",
                texto: "팬들이 당신에게 전하고 싶은 이야기."
            },
            {
                titulo: "추억",
                texto: "우리가 기억하고 싶은 것: 당신을 떠올리게 하는 순간, 사진, 영상, 음악."
            }
        ]
    },


    pt: {
        pagina: "Bem-vindo",

        idioma: "Idioma",

        convite: {
            titulo: "Quer deixar<br>registrado sua memória<br>com o <span class=\"marco\">Marco?</span>",
            subtitulo: "Dentro do site<br>há uma sessão especial<br>para isso."
        },

        cards: [
            {
                titulo: "Para Você",
                texto: "Tudo começa aqui. O propósito deste espaço."
            },
            {
                titulo: "Mensagens",
                texto: "O que os fãs querem te dizer."
            },
            {
                titulo: "Memórias",
                texto: "O que queremos relembrar: momentos, fotos, vídeos e músicas que nos fazem lembrar de você."
            }
        ]
    },


    en: {
        pagina: "Welcome",

        idioma: "Language",

        convite: {
            titulo: "Want to leave<br>a memory with<br><span class=\"marco\">Marco?</span>",
            subtitulo: "Inside the site<br>there's a special place<br>for that."
        },

        cards: [
            {
                titulo: "For You",
                texto: "Everything starts here. The purpose of this space."
            },
            {
                titulo: "Messages",
                texto: "What the fans want to tell you."
            },
            {
                titulo: "Memories",
                texto: "What we want to remember: moments, photos, videos and songs that remind us of you."
            }
        ]
    }

};


    const botoes = document.querySelectorAll(
        ".idioma-menu button[data-language]"
    );

    const tituloPrincipal = document.querySelector(
        ".boas-vindas h1"
    );

    const cards = document.querySelectorAll(
        ".navegacao .card"
    );

    const rotuloIdioma = document.querySelector(
        ".idioma-rotulo"
    );


    function mudarIdioma(idioma) {

        const traducao = idiomas[idioma];

        if (!traducao) return;


        /* =========================
           TÍTULO PRINCIPAL
        ========================== */

        if (tituloPrincipal) {
            tituloPrincipal.textContent = traducao.pagina;
        }


        /* =========================
           CARDS
        ========================== */

        cards.forEach((card, index) => {

            const dados = traducao.cards[index];

            if (!dados) return;

            const titulo = card.querySelector("h2");
            const texto = card.querySelector("p");

            if (titulo) {
                titulo.textContent = dados.titulo;
            }

            if (texto) {
                texto.textContent = dados.texto;
            }

        });


        /* =========================
           CONVITE DA FADINHA
        ========================== */

        const tituloConvite = document.querySelector(
            ".convite-fada-titulo"
        );

        const subConvite = document.querySelector(
            ".convite-fada-sub"
        );

        if (tituloConvite && traducao.convite) {
            tituloConvite.innerHTML = traducao.convite.titulo;
        }

        if (subConvite && traducao.convite) {
            subConvite.innerHTML = traducao.convite.subtitulo;
        }


        /* =========================
           BOTÃO ATIVO
        ========================== */

        botoes.forEach(botao => {

            botao.classList.toggle(
                "ativo",
                botao.dataset.language === idioma
            );

        });


        /* =========================
           RÓTULO DO BOTÃO
        ========================== */

        if (rotuloIdioma) {
            rotuloIdioma.textContent = traducao.idioma;
        }


        /* =========================
           HTML LANG
        ========================== */

        document.documentElement.lang = idioma;


        /* =========================
           SALVAR IDIOMA
        ========================== */

        localStorage.setItem(
            "idiomaDMarco",
            idioma
        );

    }


    /* =========================
       CLIQUE NOS IDIOMAS
    ========================== */

    botoes.forEach(botao => {

        botao.addEventListener("click", () => {

            mudarIdioma(
                botao.dataset.language
            );

            fecharMenuIdioma();

        });

    });


    /* =========================
       ABRIR / FECHAR O MENU
    ========================== */

    const botaoIdioma = document.querySelector(
        "[data-idioma-botao]"
    );

    const menuIdioma = document.querySelector(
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


    /* =========================
       IDIOMA INICIAL
    ========================== */

    const idiomaSalvo =
        localStorage.getItem("idiomaDMarco");


    if (
        idiomaSalvo &&
        idiomas[idiomaSalvo]
    ) {

        mudarIdioma(idiomaSalvo);

    } else {

        mudarIdioma("ko");

    }

    /* =========================
       EXPLOSÃO DE PÓ DE FADA
       Tocar na fadinha do convite espalha magia:
       uma explosão delicada de partículas brilhantes
       ao redor dela. Cada toque gera uma nova animação.
    ========================== */

    const fadaSite = document.querySelector(
        ".convite-fada-site .fada-site"
    );

    if (fadaSite) {

        fadaSite.addEventListener("click", () => {

            /* Limite para não acumular partículas
               com toques seguidos. */
            const antigas = fadaSite.querySelectorAll(
                ".explosao-particula"
            );
            if (antigas.length > 40) {
                antigas.forEach((particula, i) => {
                    if (i < 14) particula.remove();
                });
            }

            const total = 14;

            for (let i = 0; i < total; i++) {

                const particula =
                    document.createElement("span");

                particula.className =
                    "explosao-particula " +
                    (i % 3 === 0 ? "brilho" : "estrela");

                const angulo = Math.random() * Math.PI * 2;
                const distancia = 18 + Math.random() * 30;
                const dx = Math.cos(angulo) * distancia;
                const dy = Math.sin(angulo) * distancia;

                particula.style.setProperty(
                    "--dx", dx.toFixed(1) + "px"
                );
                particula.style.setProperty(
                    "--dy", dy.toFixed(1) + "px"
                );
                particula.style.setProperty(
                    "--tam",
                    (5 + Math.random() * 7).toFixed(1) + "px"
                );
                particula.style.setProperty(
                    "--dur",
                    (1.1 + Math.random() * 0.7).toFixed(2) + "s"
                );
                particula.style.setProperty(
                    "--delay",
                    (Math.random() * 0.12).toFixed(2) + "s"
                );

                particula.addEventListener(
                    "animationend",
                    () => particula.remove()
                );

                fadaSite.appendChild(particula);

            }

            /* O brilho da fadinha pulsa junto. */
            fadaSite.classList.remove("explodindo");
            void fadaSite.offsetWidth;
            fadaSite.classList.add("explodindo");
            setTimeout(
                () => fadaSite.classList.remove("explodindo"),
                950
            );

        });

    }

});
