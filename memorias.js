document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       DADOS — momentos e músicas dos formulários
       (nome, país, momento, fotos/vídeos do Drive e músicas)
    ====================================================== */

    const MOMENTOS = [{"id": "br-aline-lee", "nome": "aline lee", "instagram": "aline___lee", "pais": "brasil", "momento": "vou compartilhar em foto", "midia": [{"id": "1VaYsA5uhP-9KITmXp6roAy5bOUlHYlZ9", "tipo": "video"}, {"id": "1RjcfE70_QwBp6B-HAY3Rshul-C0K1ndX", "tipo": "foto"}, {"id": "1F7-spqwBc9XO5snFMVnbaPjBt2EihXsz", "tipo": "foto"}], "musicaLembra": "", "musicaIndica": "Janeiro - Não Ao Futebol Moderno"}, {"id": "br-karoool", "nome": "Karoool", "instagram": "@karolfdutra", "pais": "Brasil", "momento": "Sim tenho video e foto desse dia incrível que ele veio um simples gesto de coração deixou a gente feliz", "midia": [{"id": "1VXpJALlLfUjsz9GfUndt3Y6u0A5vVmqN", "tipo": "video"}], "musicaLembra": "Todas que ele tocou como dj no dia rs", "musicaIndica": "Dimple do Bts"}, {"id": "br-mandy-cunha", "nome": "Mandy cunha", "instagram": "b.dc.mandy", "pais": "Brasil", "momento": "The show in Manaus, he transformed a simple Saturday night into a huge party, spreading joy and charisma to everyone. I'll never forget his incredible energy on stage, singing, jumping, dancing ...and making everyone share the same energy as him. Besides enchanting everyone with his beauty, haha. It was an incredible night that I will never forget. Having the opportunity to see this amazing artist so close is definitely one of my top moments in life.", "midia": [{"id": "1iyoclFM6tH68-WyCzGEqlmk6IawbCEqM", "tipo": "video"}], "musicaLembra": "Ateez - Eternal sunshine ( Happy and talk about good moments)", "musicaIndica": "Ateez - Enough ( Remember that I will always be here for you)"}, {"id": "br-taina", "nome": "Taina", "instagram": "@_taina_muniz_", "pais": "Brasil", "momento": "가장 소중하게 간직하고 있는 순간 중 하나는 직접 당신을 만났던 날입니다. 그때 팬들을 향한 당신의 다정함과 사랑, 그리고 진심 어린 마음을 가까이에서 느낄 수 있었어요. 당신이 팬 한 사람 한 사람을 얼마나 소중하게 생각하는지 정말 느껴졌습니다.\n그날은 제게 가장 소중한 추억 중 하나이며, 떠올릴 때마다 언제나 미소를 짓게 만드는 기억입니다. ❤️", "midia": [{"id": "1ZZnIaNJnTHpy0O3PQUAVNXItkQMuuU9H", "tipo": "video"}, {"id": "152jhEfXpvI4ImnU1-SQNCmHmjQgzeMU-", "tipo": "video"}], "musicaLembra": "We Like 2 Party - BIGBANG", "musicaIndica": "Love Myself – BTS 이 노래가 언제나 당신에게 스스로를 사랑하고, 자신을 잘 돌보며, 얼마나 소중한 사람인지를 잊지 않도록 따뜻하게 일깨워 주기를 바랍니다. ❤️"}, {"id": "br-emilly", "nome": "Emilly", "instagram": "@enny.gs", "pais": "Brasil", "momento": "Eu tive a sorte grande de viver vários momentos especiais com você, momentos que eu nunca vou esquecer. 🫶🏻🇧🇷  Mas existe um em específico que é o meu favorito: no “El After”, eu levei uma rosa vermelha para você como forma de agradecer pelas noites mais divertidas que eu já tive. Antes de entregá-la, criei coragem para dar um cheirinho e um beijinho na rosa. Você achou engraçado, colocou a mão no coração e deu risada.  Depois que eu entreguei, eu poderia ter imaginado qualquer reação, menos a que você teve. Você simplesmente fez o mesmo, deu um cheirinho e um beijinho na rosa. Eu fiquei tão feliz e, ao mesmo tempo, morrendo de vergonha.  Você fez uma referência exagerada, agradecendo, e eu fiz o mesmo. Depois disso, nós dois rimos muito.  E, para fechar com chave de ouro, não demorou para você tirar uma foto e postar nos stories do Instagram.  Obrigada por ter sido tão atencioso e gentil. Vou guardar esse momento com muito carinho. 🫶🏻🇧🇷", "midia": [{"id": "14xXwhzauPD6aOWbtHSiSGjxhGk5CQdfL", "tipo": "foto"}], "musicaLembra": "Beauty and a Beat — Justin Bieber feat. Nicki Minaj  Essa é a nossa música. Ela estava tocando quando aconteceu a nossa primeira interação, e desde então passou a ter um significado ainda mais especial para mim. 🫶🏻🇧🇷  Um trecho da música:  \"I wanna show you all the finer things in life, so just forget about the world, we young tonight. I'm comin' for ya, I'm comin' for ya.\" 🫶🏻🇧🇷", "musicaIndica": "Não é bem uma indicação, porque, como um bom V.I.P do Big Bang, eu sei que você já conhece. 🫶🏻🇧🇷   Mas uma das minhas músicas preferidas é: \"FXXK IT\""}, {"id": "br-moura-natana", "nome": "Moura Natana", "instagram": "@mouranataaa", "pais": "Brasil", "momento": "Tenho sim o momento em que ele pegou meu celular e filmou para mim foi tudo 🖤", "midia": [{"id": "1XiNxNPJKmqqJjIzp7D7xWAUKIEeHBs1c", "tipo": "foto"}, {"id": "13LQuqfbLN29EmoFfjdq9-sEjwOGVjCeR", "tipo": "video"}], "musicaLembra": "We Like 2 Party", "musicaIndica": "The rose-Back to me"}, {"id": "br-cacau", "nome": "Cacau", "instagram": "@cacau_nsouzaa", "pais": "Brazil", "momento": "Meu primeiro contato com Marco,sua alegria e simpatia me iluminaram,me senti muito amada ❤️", "midia": [{"id": "1n4gEgqhjnb9F63zWlz5Q48sUq9-v2x-l", "tipo": "video"}], "musicaLembra": "We Like 2 Party- Bigbang", "musicaIndica": "Vampiro- Matue"}, {"id": "br-cissa", "nome": "Cissa", "instagram": "@cissaalves_", "pais": "Brasil", "momento": "Você pronunciando o meu nome sempre me deixa muito muito feliz!!! ☺️", "midia": [{"id": "1KHQveZ6e59fUJZBBA-T9p86It20yZX7C", "tipo": "video"}], "musicaLembra": "September Canção de Earth, Wind & Fire ‧ 1978", "musicaIndica": "24/7, 365 Elijah woods"}, {"id": "br-shirley", "nome": "Shirley 🌙", "instagram": "@_shirleycarlah", "pais": "Brasil", "momento": "Sim, no show em Recife dia 26.07.2026 Marcos, eu queria que você soubesse o quanto você é incrível. Tive a oportunidade de te ver aqui em Recife e você é simplesmente surreal! O carinho que você tem pelo público, a atenção, a forma como você interage com todos... sua presença no palco é fora de série, dá vontade de ficar ali para sempre te vendo tocar. Sua alegria, seu jeito de animar, você tocando, pulando, dançando, cantando e contagiando todo mundo com essa energia incomparável... Continue sendo sempre essa pessoa especial, que não mede esforços para atender a cada um que está ali pedindo uma foto ou um abraço. Quando te vi descendo do palco e indo para o meio da galera pra dançar e interagir com todos, foi ali que eu percebi que era naquele lugar que eu realmente deveria estar. Obrigada por ser quem você é. Espero que volte em breve para Recife, já estamos com saudades!", "midia": [{"id": "1VtNY1ZWWVLxOcO_hDHMymSmz000XO1OT", "tipo": "foto"}, {"id": "1EC7sruI-XVItTly4vXeX-YkqvLgxwVo4", "tipo": "video"}], "musicaLembra": "\"Fuck it all\"", "musicaIndica": "Dan + Shay, Justin Bieber - 10,000 Hours"}, {"id": "br-aninha", "nome": "Aninha", "instagram": "aninhaazeredo7", "pais": "Brasil", "momento": "A lembrança mais especial sempre vai ser sobre a forma com carinho que ele tratou os fãs no show do Rio", "midia": [{"id": "1TqBeAb0T657582ZNMgv-DIna31xR2Ir2", "tipo": "video"}, {"id": "1Tj2gPS-9g637vCXxHqt7ZgBtyUywXIym", "tipo": "video"}, {"id": "1HpP66vTwrfCX4ywlMPNqk7sw5-llvbjM", "tipo": "foto"}], "musicaLembra": "Chachachá- jósean log", "musicaIndica": "Never lot"}, {"id": "br-silvinha", "nome": "Silvinha", "instagram": "@silvinhacpd", "pais": "Brasil", "momento": "Não consegui me aproximar muito do Marco, mas até a distância, guardo em minha memória, cada imagem da participação como DJ no show do El Capitxn. Ter assistido o show do El Capitxn com a sua participação foi perfeito.", "midia": [], "musicaLembra": "Daechwita jundo com El Capitxn.", "musicaIndica": "Way back into Love"}, {"id": "br-larihmartins", "nome": "LarihMartins", "instagram": "@larii.martinsf", "pais": "Brasil", "momento": "Após o show do el capitxn, eles começaram a apresentação e eu estava colada no palco, e na empolgação ele deu bebida na boca da galera eu estava lá na frente  e fui prestigiada com este momento, inclusive fiquei apaixonada naquela tequila e infelizmente ela não vende no Brasil, no vídeo em questão que eu anexei abaixo eu sou mocinha de blusa listrada vermelho e preto 😅😅, tem um vídeo também que a kick the rules postou", "midia": [{"id": "1suX9Qae9RVnE1QCNJgmcYcwMpv83bdl8", "tipo": "video"}], "musicaLembra": "Bigbang - Bang bang bang", "musicaIndica": "Family affair - mary J. Blige ( gosto muito da vibe dessa música ) levanta até defunto 🤣🤣"}, {"id": "br-monique-resende", "nome": "Monique Resende", "instagram": "Niqueresende", "pais": "Brasil", "momento": "Ahh quando ele pegou minha bandeira Brasil/Coreia do sul e quando usou o chaveiro de golfinho que dei Minha bandeira Brasil/Coreia do sul e Chaveiro de Golfinho", "midia": [{"id": "1AXNfTH0IqzeHbO4WYpmm65H-jXdq9IvU", "tipo": "video"}, {"id": "1ZJT7pVRNdTExscFR4rP47uwthsTeS3aU", "tipo": "video"}], "musicaLembra": "Fucked up", "musicaIndica": "Sequência feiticeira"}, {"id": "br-maia", "nome": "Maia", "instagram": "@sra.maiatarquino", "pais": "Brasil", "momento": "Coreano", "midia": [], "musicaLembra": "Go! - Cortis", "musicaIndica": "Lua - Ana Castela/ Alok / Hungria"}, {"id": "br-malex", "nome": "Malex", "instagram": "@mmmalexita", "pais": "Brasil", "momento": "Eu bebendo sendo que eu não bebo kkk Uma das melhores experiências do show foi conhecer quase todas as músicas do setlist. Isso me fez sentir que esse show tinha sido feito para mim e me permitiu aproveitar tudo ao máximo. \n\nE tem outra coisa que eu sei que nunca vou esquecer: eu, que não bebo álcool, terminei tomando um shot de tequila porque o Marco me ofereceu. \n\nFoi épico, completamente inesperado e, sem dúvida, um dos momentos mais memoráveis de toda essa experiência.", "midia": [], "musicaLembra": "We like 2 party - Bigbang", "musicaIndica": "ONE  - Swedish House Mafia"}, {"id": "br-bianca-m", "nome": "Bianca M.", "instagram": "@biancameira51", "pais": "Brasil", "momento": "Sim, o show em Porto Alegre (12/07/2026)", "midia": [{"id": "1C7kqLgc-EYuVIVSy3UqrNv2anSBoy12p", "tipo": "video"}, {"id": "1ht1ZG1k7-0g84CEqiAVWdaKwGQapxn_X", "tipo": "video"}, {"id": "1tCi7Y2d9kBpjzq4ZR-5xDNH4Qg-v6goy", "tipo": "video"}, {"id": "1SZmMna5U7qoYiZazG3tKRmBVVvCPdJqj", "tipo": "video"}, {"id": "1vHjEbP4pKYDAFGCz5a0ojeButxbZH8_L", "tipo": "video"}], "musicaLembra": "WE LIKE 2 PARTY - BIGBANG", "musicaIndica": "Só Os Loucos Sabem - Charlie Brown Jr."}, {"id": "int-marcel", "nome": "Marcel", "instagram": "@yoonlvv", "pais": "Poland", "momento": "This moment from ElCapitxn's concert! loved it♡", "midia": [{"id": "1Yxn1UNSKLW_pWspeXzVoz0ATqBJ69dnp", "tipo": "video"}, {"id": "1CtUSn1NBdW_uCQjTY9R4OW7_1pBYumpk", "tipo": "video"}], "musicaLembra": "", "musicaIndica": "DPR Arctic - Do or Die"}, {"id": "int-ally", "nome": "Ally", "instagram": "", "pais": "Colombia", "momento": "One of my favorite moments is your TikTok lives where you rate guys' photos. I love your new song, so beautiful.", "midia": [], "musicaLembra": "5SOS heartbreak girl", "musicaIndica": "Lost on you LP"}, {"id": "int-wings-of-capitxn", "nome": "Wings of Capitxn", "instagram": "", "pais": "Philippines", "momento": "EL CAPITXN was the second artist I have watched perform. At first, I actually didn't know them so well, but I thought that it would be a great opportunity to see them live. As the concert start, I have mixed feeling of nervous and happy at the same time. Then I saw these other three friends which are Marco, Arte, and Aidan on the stage along with EL, vibing with him. I don't know them yet, BUT! At the middle of the concert, there was this one dude out of nowhere who screamed, 'I LOVE JOLLIBEE' , and I ended up laughing so hard. Then it turns out, it was MARCO. Though it wasn't a memory specifically created only for me, I will never forget how that one phrase from MARCO made me laugh really hard.", "midia": [], "musicaLembra": "Big Bang- 'BAD BOY'", "musicaIndica": "I'll be missing you'"}, {"id": "int-deobi", "nome": "DeoBi", "instagram": "@deobiiiii__", "pais": "Germany", "momento": "The party in Bochum!", "midia": [{"id": "1yKP9oyg3ZaEnRJB_VIMEXwqYJ5O_y2mU", "tipo": "video"}], "musicaLembra": "", "musicaIndica": "Xdinary Heroes - Helium Balloon"}, {"id": "int-rominacantero200", "nome": "Rominacantero200", "instagram": "Rominacantero200", "pais": "Argentina", "momento": "Sí hubo un momento en la que estuvimos en el show Y él salió con la bandera de Argentina cuando Argentina metía gol y Fue genial ver como gente de otros lugares tenían puesta la bandera de Argentina y la camiseta Argentina los amé", "midia": [], "musicaLembra": "Cuando escucho pop me recuerdan jaja", "musicaIndica": "Rkt de la argentina"}, {"id": "int-sara-valiente-argentina", "nome": "Sara Valiente. Argentina 🇦🇷", "instagram": "@army.cookies.sv", "pais": "Argentina", "momento": "Llenaste mi corazon de alegría en el momento indicado de mi vida 🥹🫶", "midia": [{"id": "1Kt8fjf05GMbaaYZB8r352IP9MxtoMd7w", "tipo": "video"}], "musicaLembra": "", "musicaIndica": "In to the sun. Bts"}];


    /* =====================================================
       TRADUÇÕES
    ====================================================== */

    const traducoes = {

        ko: {

            nav: {
                paraVoce: "당신을 위해",
                mensagens: "메시지",
                memorias: "추억"
            },

            idioma:
                "언어",

            titulo:
                "추억",

            subtitulo:
                "기억하고 싶은 것: 당신을 떠올리게 하는 순간, 사진, 영상, 그리고 음악.",

            momentos:
                "순간들",

            musicas:
                "음악",

            musicasLembram:
                "마르코를 떠올리게 하는 노래",

            musicasIndicadas:
                "마르코에게 추천하는 노래",

            progresso:
                "추억 {total}개 중 {vistos}개 봄",

            progressoTodos:
                "모든 추억을 보았어요 ✦",

            verMais:
                "더 보기",

            verMenos:
                "접기",

            soTexto:
                "텍스트만",

            foto:
                "사진",

            fotos:
                "사진",

            video:
                "영상",

            videos:
                "영상",

            assinatura1:
                "프로젝트 기획",

            assinatura2:
                "ADM DA @FANPAGE_D.MARCOEFFECT"
        },


        pt: {

            nav: {
                paraVoce: "PARA VOCÊ",
                mensagens: "MENSAGENS",
                memorias: "MEMÓRIAS"
            },

            idioma:
                "Idioma",

            titulo:
                "Memórias",

            subtitulo:
                "O que queremos relembrar: momentos, fotos, vídeos e músicas que nos fazem lembrar de você.",

            momentos:
                "Momentos",

            musicas:
                "Músicas",

            musicasLembram:
                "Músicas que lembram o Marco",

            musicasIndicadas:
                "Músicas indicadas para ele ouvir",

            progresso:
                "{vistos} de {total} momentos vistos",

            progressoTodos:
                "Você viu todos os momentos ✦",

            verMais:
                "ver mais",

            verMenos:
                "ver menos",

            soTexto:
                "só texto",

            foto:
                "foto",

            fotos:
                "fotos",

            video:
                "vídeo",

            videos:
                "vídeos",

            assinatura1:
                "PROJETO IDEALIZADO PELA",

            assinatura2:
                "ADM DA @FANPAGE_D.MARCOEFFECT"
        },


        en: {

            nav: {
                paraVoce: "FOR YOU",
                mensagens: "MESSAGES",
                memorias: "MEMORIES"
            },

            idioma:
                "Language",

            titulo:
                "Memories",

            subtitulo:
                "What we want to remember: moments, photos, videos and songs that remind us of you.",

            momentos:
                "Moments",

            musicas:
                "Music",

            musicasLembram:
                "Songs that remind us of Marco",

            musicasIndicadas:
                "Songs recommended for him to listen to",

            progresso:
                "{vistos} of {total} moments seen",

            progressoTodos:
                "You've seen all the moments ✦",

            verMais:
                "see more",

            verMenos:
                "see less",

            soTexto:
                "text only",

            foto:
                "photo",

            fotos:
                "photos",

            video:
                "video",

            videos:
                "videos",

            assinatura1:
                "A PROJECT CREATED BY",

            assinatura2:
                "ADM DA @FANPAGE_D.MARCOEFFECT"
        }

    };


    /* =====================================================
       ELEMENTOS
    ====================================================== */

    const elementosTexto =
        document.querySelectorAll("[data-i18n]");


    /* =====================================================
       IDIOMA ATUAL
    ====================================================== */

    let idiomaAtual =
        localStorage.getItem("idiomaDMarco") || "ko";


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


        atualizarProgresso();
        renderizarEtiquetas();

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
        document.querySelectorAll(".memorias-link");


    links.forEach(link => {

        link.addEventListener("click", () => {

            links.forEach(outro => {
                outro.classList.remove("ativo");
            });

            link.classList.add("ativo");

        });

    });


    /* =====================================================
       VISTOS — guardados no aparelho, como em Mensagens
    ====================================================== */

    const CHAVE_MOMENTOS = "memoriasVistasDMarco";
    const CHAVE_MUSICAS = "musicasVistasDMarco";


    function carregarVistos(chave) {

        try {

            return new Set(
                JSON.parse(
                    localStorage.getItem(chave) || "[]"
                )
            );

        } catch (error) {

            return new Set();

        }

    }


    function salvarVistos(chave, conjunto) {

        try {

            localStorage.setItem(
                chave,
                JSON.stringify([...conjunto])
            );

        } catch (error) {

            /* Sem armazenamento: segue sem guardar. */

        }

    }


    const momentosVistos = carregarVistos(CHAVE_MOMENTOS);
    const musicasVistas = carregarVistos(CHAVE_MUSICAS);


    /* =====================================================
       PROGRESSO
    ====================================================== */

    const linhaProgresso =
        document.querySelector("[data-progresso-linha]");

    const textoProgresso =
        document.querySelector("[data-progresso-texto]");


    function atualizarProgresso() {

        const total = MOMENTOS.length;

        const vistos = MOMENTOS.filter(
            momento => momentosVistos.has(momento.id)
        ).length;


        if (linhaProgresso) {

            linhaProgresso.style.setProperty(
                "--progresso",
                total ? (vistos / total * 100) + "%" : "0%"
            );

        }


        if (textoProgresso) {

            textoProgresso.textContent =
                vistos >= total
                    ? t("progressoTodos")
                    : t("progresso")
                        .replace("{vistos}", vistos)
                        .replace("{total}", total);

        }

    }


    /* =====================================================
       ETIQUETAS (fotos / vídeos / só texto)
    ====================================================== */

    function etiquetaMomento(momento) {

        const fotos = momento.midia.filter(
            item => item.tipo === "foto"
        ).length;

        const videos = momento.midia.filter(
            item => item.tipo === "video"
        ).length;

        const partes = [];

        if (fotos === 1) partes.push("1 " + t("foto"));
        if (fotos > 1) partes.push(fotos + " " + t("fotos"));
        if (videos === 1) partes.push("1 " + t("video"));
        if (videos > 1) partes.push(videos + " " + t("videos"));

        if (!partes.length) return t("soTexto");

        return partes.join(" • ");

    }


    function renderizarEtiquetas() {

        document.querySelectorAll(
            "[data-etiqueta]"
        ).forEach(elemento => {

            const momento = MOMENTOS.find(
                item => item.id === elemento.dataset.etiqueta
            );

            if (momento) {
                elemento.textContent =
                    etiquetaMomento(momento);
            }

        });

    }


    /* Aplica o idioma agora que vistos e progresso
       já foram inicializados. */
    aplicarIdioma(idiomaAtual);


    /* =====================================================
       RENDER — MOMENTOS
    ====================================================== */

    const listaMomentos =
        document.querySelector("[data-lista-momentos]");

    const LIMITE_TEXTO = 180;


    function marcarMomentoVisto(id, cartao) {

        if (momentosVistos.has(id)) return;

        momentosVistos.add(id);

        salvarVistos(CHAVE_MOMENTOS, momentosVistos);

        if (cartao) cartao.classList.add("visto");

        atualizarProgresso();

    }


    MOMENTOS.forEach(momento => {

        const cartao = document.createElement("article");

        cartao.className = "momento-cartao";

        if (momentosVistos.has(momento.id)) {
            cartao.classList.add("visto");
        }


        const ponto = document.createElement("span");

        ponto.className = "momento-ponto";

        ponto.setAttribute("aria-hidden", "true");

        cartao.appendChild(ponto);


        /* ---------- MÍDIA ---------- */

        const midia = document.createElement("div");

        midia.className = "momento-midia";

        const internacional =
            momento.id.indexOf("int-") === 0;

        momento.midia.forEach(item => {

            const urlArquivo =
                "https://drive.google.com/file/d/" +
                item.id + "/view";

            const link = document.createElement("a");

            link.href = urlArquivo;

            link.target = "_blank";

            link.rel = "noopener";

            link.addEventListener("click", evento => {

                evento.stopPropagation();

                marcarMomentoVisto(momento.id, cartao);

            });


            if (item.tipo === "foto") {

                link.className = "momento-foto";

                const img = document.createElement("img");

                img.src =
                    "https://drive.google.com/thumbnail?id=" +
                    item.id + "&sz=w800";

                img.alt = "";

                img.loading = "lazy";

                link.appendChild(img);

            } else if (internacional) {

                /* Arquivos internacionais ainda sem
                   miniatura confirmada: tile com play. */

                link.className = "momento-video";

                const icone = document.createElement("span");

                icone.className = "momento-video-sem-foto";

                icone.textContent = "▶";

                link.appendChild(icone);

            } else {

                link.className = "momento-video";

                const img = document.createElement("img");

                img.src =
                    "https://drive.google.com/thumbnail?id=" +
                    item.id + "&sz=w800";

                img.alt = "";

                img.loading = "lazy";

                link.appendChild(img);

                const icone = document.createElement("span");

                icone.className = "momento-video-icone";

                icone.textContent = "▶";

                link.appendChild(icone);

            }

            midia.appendChild(link);

        });

        cartao.appendChild(midia);


        /* ---------- TEXTO ---------- */

        const texto = document.createElement("div");

        texto.className = "momento-texto";


        const nome = document.createElement("h3");

        nome.className = "momento-nome";

        nome.textContent = momento.nome;

        const pais = document.createElement("span");

        pais.className = "momento-pais";

        pais.textContent = " • " + momento.pais;

        nome.appendChild(pais);

        texto.appendChild(nome);


        const descricao = document.createElement("p");

        descricao.className = "momento-descricao";

        const textoCompleto = momento.momento || "";

        const longo = textoCompleto.length > LIMITE_TEXTO;

        descricao.textContent = longo
            ? textoCompleto.slice(0, LIMITE_TEXTO) + "…"
            : textoCompleto;

        texto.appendChild(descricao);


        if (longo) {

            const botao = document.createElement("button");

            botao.type = "button";

            botao.className = "momento-ver-mais";

            botao.textContent = t("verMais");

            let expandido = false;

            botao.addEventListener("click", evento => {

                evento.stopPropagation();

                expandido = !expandido;

                descricao.textContent = expandido
                    ? textoCompleto
                    : textoCompleto.slice(0, LIMITE_TEXTO) + "…";

                botao.textContent = expandido
                    ? t("verMenos")
                    : t("verMais");

            });

            texto.appendChild(botao);

        }


        const etiqueta = document.createElement("div");

        etiqueta.className = "momento-etiqueta";

        etiqueta.dataset.etiqueta = momento.id;

        etiqueta.textContent = etiquetaMomento(momento);

        texto.appendChild(etiqueta);


        cartao.appendChild(texto);


        cartao.addEventListener("click", () => {

            marcarMomentoVisto(momento.id, cartao);

        });


        listaMomentos.appendChild(cartao);

    });


    atualizarProgresso();


    /* =====================================================
       RENDER — MÚSICAS
    ====================================================== */

    function urlPlataforma(plataforma, musica) {

        const busca = encodeURIComponent(musica);

        if (plataforma === "apple") {
            return "https://music.apple.com/br/search?term=" + busca;
        }

        if (plataforma === "spotify") {
            return "https://open.spotify.com/search/" + busca;
        }

        return "https://www.youtube.com/results?search_query=" + busca;

    }


    function montarListaMusicas(seletor, tipo, campo) {

        const lista = document.querySelector(seletor);

        if (!lista) return;

        let numero = 0;

        MOMENTOS.forEach(momento => {

            const musica = (momento[campo] || "").trim();

            if (!musica) return;

            numero += 1;

            const chave = tipo + "-" + momento.id;

            const item = document.createElement("li");

            item.className = "musica-item";

            if (musicasVistas.has(chave)) {
                item.classList.add("visto");
            }


            const ponto = document.createElement("span");

            ponto.className = "musica-ponto";

            ponto.setAttribute("aria-hidden", "true");

            item.appendChild(ponto);


            const num = document.createElement("span");

            num.className = "musica-numero";

            num.textContent =
                String(numero).padStart(2, "0");

            item.appendChild(num);


            const nome = document.createElement("span");

            nome.className = "musica-nome";

            nome.textContent = musica;

            item.appendChild(nome);


            const plataformas =
                document.createElement("div");

            plataformas.className = "musica-plataformas";

            [
                ["apple", "Apple Music"],
                ["spotify", "Spotify"],
                ["youtube", "YouTube"]
            ].forEach(([plataforma, rotulo]) => {

                const link = document.createElement("a");

                link.href =
                    urlPlataforma(plataforma, musica);

                link.target = "_blank";

                link.rel = "noopener";

                link.textContent = rotulo;

                link.addEventListener("click", () => {

                    if (musicasVistas.has(chave)) return;

                    musicasVistas.add(chave);

                    salvarVistos(CHAVE_MUSICAS, musicasVistas);

                    item.classList.add("visto");

                });

                plataformas.appendChild(link);

            });

            item.appendChild(plataformas);


            const quem = document.createElement("span");

            quem.className = "musica-quem";

            quem.textContent = momento.nome;

            item.appendChild(quem);


            lista.appendChild(item);

        });

    }


    montarListaMusicas(
        "[data-lista-lembram]",
        "lembra",
        "musicaLembra"
    );

    montarListaMusicas(
        "[data-lista-indicadas]",
        "indica",
        "musicaIndica"
    );

});
