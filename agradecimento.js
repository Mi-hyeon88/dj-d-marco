document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       TRADUÇÕES
       O idioma principal é o coreano: é o idioma aplicado
       quando não há idioma salvo. O texto em português é
       o texto exato da referência enviada.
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

            avisoAtualizacao:
                "페이지 업데이트 중",

            carregandoTexto:
                "로딩 중…",

            data:
                "2026년 12월",

            titulo:
                "감사합니다",

            agradecimento1:
                "진심으로 감사합니다, 이 사이트가 생명을 가질 수 있도록 도와주신 모든 분께.",

            agradecimento2:
                "메시지와 추억, 신뢰를 보내주시고, 길이 어려워졌을 때 포기하지 않도록 힘을 주셔서 감사합니다.",

            agradecimento3:
                "이 프로젝트는 2026년 8월에 시작했고, 많은 어려움을 겪은 끝에 마침내 완성할 수 있었습니다. 여러분은 이 프로젝트의 소중한 일부입니다.",

            agradecimento4:
                "일상은 바쁘고, 우리는 늘 내일 말할 수 있을 거라고 생각합니다. 하지만 사랑은 지금 말해야 합니다, 그 사람이 여기 있어 들을 수 있을 때.",

            agradecimento5:
                "이 모든 사랑이 D. Marco의 마음에 닿기를 바랍니다. 그리고 흐린 날에는 이 사이트가 그의 빛이 되기를 바랍니다.",

            agradecimento6:
                "그리고 이 페이지의 끝에서 새로운 메시지를 남기고, 추억을 공유하고, 그에게 몇 마디를 전할 수 있는 특별한 공간도 만나실 수 있습니다. 이미 참여하신 분들도 다시 참여하실 수 있습니다.",

            assinaturaLugar:
                "[ sua assinatura rubricada ]",

            assinaturaAmor:
                "사랑을 담아, 팬페이지 관리자",

            admPrefixo:
                "",

            admSufixo:
                " 관리자",

            voceConhece:
                "D. Marco를 아시나요?",

            dataNascimento:
                "1993년 12월 29일",

            perfil:
                "ENTP · 염소자리 · 닭띠",

            signoCapricornio:
                "염소자리",

            signoGalo:
                "닭띠",

            tipoSanguineo:
                "혈액형: 알 수 없음",

            junto:
                "🍅 함께 🍅",

            ondeEncontrar:
                "D. Marco를 만날 수 있는 곳:",

            idealizadora:
                "프로젝트 기획자",

            perfisOficiais:
                "공식 프로필",

            convite:
                "그에게 메시지나 특별한 순간을 남기고 싶으신가요?",

            botao:
                "여기를 클릭하세요 →",

            ps:
                "여기에 있는 모든 메시지와 추억은 팬들이 이 공간의 일부가 되도록 허락하며 공유해 주신 것입니다.",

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

            avisoAtualizacao:
                "Página em atualização",

            carregandoTexto:
                "Carregando…",

            data:
                "Dezembro de 2026",

            titulo:
                "Obrigada",

            agradecimento1:
                "Obrigada, do fundo do meu coração, a cada pessoa que colaborou para que esse site pudesse ter vida.",

            agradecimento2:
                "Obrigada pelas mensagens, pelas memórias, pela confiança e por me darem forças para não desistir quando o caminho ficou difícil.",

            agradecimento3:
                "Iniciei esse projeto em agosto de 2026 e, depois de muitos desafios, finalmente consegui concluí-lo. Vocês são parte importante dele.",

            agradecimento4:
                "O dia a dia é corrido, a gente sempre acha que vai poder dizer amanhã. Mas o amor precisa ser dito agora, enquanto a pessoa está aqui, podendo ouvir.",

            agradecimento5:
                "Que todo esse amor chegue até o coração do D. Marco. E que, nos dias nublados, este site possa ser a sua luz.",

            agradecimento6:
                "E, ao final desta página, você também encontrará um espaço especial para deixar novas mensagens, compartilhar uma memória ou dedicar algumas palavras a ele. Mesmo quem já participou pode participar novamente.",

            assinaturaLugar:
                "[ sua assinatura rubricada ]",

            assinaturaAmor:
                "Com amor, ADM da Fanpage",

            admPrefixo:
                "ADM da",

            admSufixo:
                "",

            voceConhece:
                "Você conhece o D. Marco?",

            dataNascimento:
                "29 de dezembro de 1993",

            perfil:
                "ENTP · Capricórnio · Galo",

            signoCapricornio:
                "Capricórnio",

            signoGalo:
                "Galo",

            tipoSanguineo:
                "Tipo sanguíneo: desconhecido",

            junto:
                "🍅 JUNTO 🍅",

            ondeEncontrar:
                "Onde encontrar o D. Marco:",

            idealizadora:
                "Idealizadora do projeto",

            perfisOficiais:
                "Perfis Oficiais",

            convite:
                "Quer deixar uma mensagem, um momento especial para ele?",

            botao:
                "Clique aqui →",

            ps:
                "Cada mensagem e memória aqui presente foi compartilhada pelos fãs, com sua autorização para fazer parte deste espaço.",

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

            avisoAtualizacao:
                "Page being updated",

            carregandoTexto:
                "Loading…",

            data:
                "December 2026",

            titulo:
                "Thank You",

            agradecimento1:
                "Thank you, from the bottom of my heart, to everyone who helped bring this site to life.",

            agradecimento2:
                "Thank you for the messages, the memories, the trust, and for giving me strength not to give up when the road got hard.",

            agradecimento3:
                "I started this project in August 2026 and, after many challenges, I finally managed to finish it. You are an important part of it.",

            agradecimento4:
                "Everyday life is hectic, and we always think we will be able to say it tomorrow. But love needs to be said now, while the person is here and can hear it.",

            agradecimento5:
                "May all this love reach D. Marco's heart. And on cloudy days, may this site be his light.",

            agradecimento6:
                "And, at the end of this page, you will also find a special space to leave new messages, share a memory, or dedicate a few words to him. Even those who have already participated can participate again.",

            assinaturaLugar:
                "[ sua assinatura rubricada ]",

            assinaturaAmor:
                "With love, Fanpage Admin",

            admPrefixo:
                "Admin of",

            admSufixo:
                "",

            voceConhece:
                "Do you know D. Marco?",

            dataNascimento:
                "29 December 1993",

            perfil:
                "ENTP · Capricorn · Rooster",

            signoCapricornio:
                "Capricorn",

            signoGalo:
                "Rooster",

            tipoSanguineo:
                "Blood type: unknown",

            junto:
                "🍅 TOGETHER 🍅",

            ondeEncontrar:
                "Where to find D. Marco:",

            idealizadora:
                "Project creator",

            perfisOficiais:
                "Official Profiles",

            convite:
                "Would you like to leave a message, a special moment for him?",

            botao:
                "Click here →",

            ps:
                "Every message and memory here was shared by the fans, with their permission to be part of this space.",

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


    /* =====================================================
       IDIOMA ATUAL
       Lido do localStorage, como nas outras páginas.
       Sem idioma salvo: coreano (padrão do site).
    ====================================================== */

    let idiomaAtual =
        localStorage.getItem("idiomaDMarco") || "ko";

    if (!traducoes[idiomaAtual]) {
        idiomaAtual = "ko";
    }


    function t(chave) {

        const partes = chave.split(".");

        let valor = traducoes[idiomaAtual];

        partes.forEach(parte => {
            valor = valor?.[parte];
        });

        return valor !== undefined ? valor : chave;

    }


    /* =====================================================
       APLICAR IDIOMA
    ====================================================== */

    function aplicarIdioma(idioma) {

        const traducao = traducoes[idioma];

        if (!traducao) return;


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


        document.documentElement.lang = idioma;

    }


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
        document.querySelectorAll(".agradecimento-link");


    links.forEach(link => {

        link.addEventListener("click", () => {

            links.forEach(outro => {
                outro.classList.remove("ativo");
            });

            link.classList.add("ativo");

        });

    });


    /* Aplica o idioma salvo ao carregar a página. */
    aplicarIdioma(idiomaAtual);

    /* Textos ja no idioma certo: revela a pagina (anti-flash). */
    if (window.revelarPaginaIdioma) window.revelarPaginaIdioma();

});
