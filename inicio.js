document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       TRADUÇÕES
    ====================================================== */

    const traducoes = {

        ko: {

            nav: {
    paraVoce: "당신을 위해",
    mensagens: "메시지",
    memorias: "추억",
    agradecimento: "감사"
},

            idioma:
                "언어",

            abertura:
    "이곳은 <span>당신을 위해</span><br>만들어졌습니다.",

paragrafo1:
    "이곳이 당신에게 <span>따뜻한 위로와 안식처</span>가 되기를 바랍니다.<br>여기에서 당신이 <span>남겨둔 순간들</span>을<br>다시 만날 수 있기를 바랍니다.",

paragrafo2:
    "어쩌면 당신은 알아차리지 못할지도 모릅니다.<br>하지만 당신의 모습은 사람들의 마음을 스쳐 갑니다.<br>당신의 <span>자연스럽고</span>, <span>즐겁고</span>, 특별한 모습은<br>오래도록 흔적을 남깁니다.",

paragrafo3:
    "세상 곳곳에는 당신을 아끼는 사람들이 있습니다.<br>당신에게 <span>따뜻한 마음</span>을 간직하고<br>당신이 어디로 가든 잘 되기를<br>바라는 사람들이 있습니다.",

paragrafo4:
    "그러니 이것을 기억하고 싶을 때, <span>돌아오세요</span>.<br>이곳은 <span>언제나 여기</span> 있을 테니까요.",

porque:
    "왜냐하면 이곳에서,",

estrela:
    "당신은 우리의<br><em>가장 큰 별입니다.</em><b>✦</b>",

            assinatura1:
                "프로젝트 기획",

            assinatura2:
                "@fanpage.d.marco 관리자"
        },


        pt: {

            nav: {
    paraVoce: "PARA VOCÊ",
    mensagens: "MENSAGENS",
    memorias: "MEMÓRIAS",
    agradecimento: "AGRADECIMENTO"
},

            idioma:
                "Idioma",

            abertura:
    "Este lugar foi criado<br><span>para você.</span>",

paragrafo1:
    "Para que seja um canto de acolhimento e refúgio.<br>Que aqui você encontre um pouco<br>dos <span>momentos que deixou pelo caminho</span>.",

paragrafo2:
    "Talvez você nem perceba,<br>mas o seu jeito de ser atravessa as pessoas.<br>Seu jeito <span>espontâneo</span>, <span>divertido</span> e único<br>deixa marcas que permanecem.",

paragrafo3:
    "Existem pessoas, em diferentes<br>lugares do mundo, que guardam<br>um <span>carinho</span> por você e torcem<br>por onde quer que você vá.",

paragrafo4:
    "Então, quando quiser lembrar disso, <span>volte</span>.<br>Este lugar <span>estará aqui</span>.",

porque:
    "Porque aqui,",

estrela:
    "você é a nossa<br><em>estrela maior.</em><b>✦</b>",

            assinatura1:
                "PROJETO IDEALIZADO PELA",

            assinatura2:
                "ADM DA @fanpage.d.marco"
        },


        en: {

            nav: {
    paraVoce: "FOR YOU",
    mensagens: "MESSAGES",
    memorias: "MEMORIES",
    agradecimento: "THANK YOU"
},

            idioma:
                "Language",

            abertura:
    "This place was created<br><span>for you.</span>",

paragrafo1:
    "So that it can be a place of comfort and refuge.<br>May you find here a little of<br>the <span>moments you left along the way</span>.",

paragrafo2:
    "Maybe you don't even realize it,<br>but the way you are touches people.<br>Your <span>spontaneous</span>, <span>fun</span> and unique way<br>leaves marks that remain.",

paragrafo3:
    "There are people, in different<br>places around the world, who hold<br><span>affection</span> for you and wish you well,<br>wherever you may go.",

paragrafo4:
    "So, whenever you want to remember this, <span>come back</span>.<br>This place <span>will be here</span>.",

porque:
    "Because here,",

estrela:
    "you are our<br><em>greatest star.</em><b>✦</b>",

            assinatura1:
                "A PROJECT CREATED BY",

            assinatura2:
                "ADMIN OF @fanpage.d.marco"
        }

    };


    /* =====================================================
       ELEMENTOS
    ====================================================== */

    const elementosTexto =
        document.querySelectorAll("[data-i18n]");

    const elementosHTML =
        document.querySelectorAll("[data-i18n-html]");


    /* =====================================================
       APLICAR IDIOMA
    ====================================================== */

    function aplicarIdioma(idioma) {

        const traducao = traducoes[idioma];

        if (!traducao) return;


        /* ---------- TEXTOS SIMPLES ---------- */

        elementosTexto.forEach(elemento => {

            const chave = elemento.dataset.i18n;

            const partes = chave.split(".");

            let valor = traducao;

            partes.forEach(parte => {
                valor = valor?.[parte];
            });

            if (valor !== undefined) {
                elemento.textContent = valor;
            }

        });


        /* ---------- TEXTOS COM HTML ---------- */

        elementosHTML.forEach(elemento => {

            const chave = elemento.dataset.i18nHtml;

            const valor = traducao[chave];

            if (valor !== undefined) {
                elemento.innerHTML = valor;
            }

        });


        /* ---------- HTML LANG ---------- */

        document.documentElement.lang = idioma;

    }


    /* =====================================================
       IDIOMA ESCOLHIDO NO SITE
    ====================================================== */

    let idiomaAtual =
        localStorage.getItem("idiomaDMarco") || "ko";


    aplicarIdioma(idiomaAtual);

    /* Textos ja no idioma certo: revela a pagina (anti-flash).
       O restante deste script roda no mesmo instante, antes
       de qualquer pintura. */
    if (window.revelarPaginaIdioma) window.revelarPaginaIdioma();


    /* =====================================================
       SELETOR DE IDIOMA
    ====================================================== */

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
            () => {

                const idioma =
                    botao.dataset.idioma;


                if (
                    !traducoes[idioma] ||
                    idioma === idiomaAtual
                ) {

                    fecharMenuIdioma();

                    return;

                }


                idiomaAtual =
                    idioma;


                try {

                    localStorage.setItem(
                        "idiomaDMarco",
                        idioma
                    );

                } catch (error) {

                    /* Sem armazenamento: segue sem guardar. */

                }


                aplicarIdioma(idioma);

                marcarBotaoIdioma();

                fecharMenuIdioma();

            }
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


    marcarBotaoIdioma();


    /* =====================================================
       NAVEGAÇÃO
    ====================================================== */

    const links =
        document.querySelectorAll(".inicio-link");


    links.forEach(link => {

        link.addEventListener("click", event => {

            const destino =
                link.dataset.nav;


            links.forEach(outro => {
                outro.classList.remove("ativo");
            });

            link.classList.add("ativo");

        });

    });

});
