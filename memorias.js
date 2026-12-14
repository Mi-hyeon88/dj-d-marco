document.addEventListener("DOMContentLoaded", async () => {

    /* =====================================================
       DADOS — momentos e músicas dos formulários
       (nome, país, momento, fotos/vídeos do Drive e músicas)
    ====================================================== */

    let MOMENTOS = [{"id": "br-aline-lee", "nome": "aline lee", "instagram": "aline___lee", "pais": "Brasil", "momento": "", "midia": [{"id": "1VaYsA5uhP-9KITmXp6roAy5bOUlHYlZ9", "tipo": "video"}, {"id": "1RjcfE70_QwBp6B-HAY3Rshul-C0K1ndX", "tipo": "foto"}, {"id": "1F7-spqwBc9XO5snFMVnbaPjBt2EihXsz", "tipo": "foto"}], "musicaLembra": "", "musicaIndica": "Janeiro - Não Ao Futebol Moderno"}, {"id": "br-karoool", "nome": "Karoool", "instagram": "@karolfdutra", "pais": "Brasil", "momento": "dia incrível que ele veio um simples gesto de coração deixou a gente feliz", "midia": [{"id": "1VXpJALlLfUjsz9GfUndt3Y6u0A5vVmqN", "tipo": "video"}], "musicaLembra": "Todas que ele tocou como dj no dia rs", "musicaIndica": "Dimple do Bts"}, {"id": "br-mandy-cunha", "nome": "Mandy cunha", "instagram": "b.dc.mandy", "pais": "Brasil", "momento": "The show in Manaus, he transformed a simple Saturday night into a huge party, spreading joy and charisma to everyone. I'll never forget his incredible energy on stage, singing, jumping, dancing ...and making everyone share the same energy as him. Besides enchanting everyone with his beauty, haha. It was an incredible night that I will never forget. Having the opportunity to see this amazing artist so close is definitely one of my top moments in life.", "midia": [{"id": "1iyoclFM6tH68-WyCzGEqlmk6IawbCEqM", "tipo": "video"}], "musicaLembra": "Ateez - Eternal sunshine ( Happy and talk about good moments)", "musicaIndica": "Ateez - Enough ( Remember that I will always be here for you)"}, {"id": "br-taina", "nome": "Taina", "instagram": "@_taina_muniz_", "pais": "Brasil", "momento": "가장 소중하게 간직하고 있는 순간 중 하나는 직접 당신을 만났던 날입니다. 그때 팬들을 향한 당신의 다정함과 사랑, 그리고 진심 어린 마음을 가까이에서 느낄 수 있었어요. 당신이 팬 한 사람 한 사람을 얼마나 소중하게 생각하는지 정말 느껴졌습니다.\n그날은 제게 가장 소중한 추억 중 하나이며, 떠올릴 때마다 언제나 미소를 짓게 만드는 기억입니다. ❤️", "midia": [{"id": "1ZZnIaNJnTHpy0O3PQUAVNXItkQMuuU9H", "tipo": "video"}, {"id": "152jhEfXpvI4ImnU1-SQNCmHmjQgzeMU-", "tipo": "video"}], "musicaLembra": "We Like 2 Party - BIGBANG", "musicaIndica": "Love Myself – BTS 이 노래가 언제나 당신에게 스스로를 사랑하고, 자신을 잘 돌보며, 얼마나 소중한 사람인지를 잊지 않도록 따뜻하게 일깨워 주기를 바랍니다. ❤️ ❤️"}, {"id": "br-emilly", "nome": "Emilly", "instagram": "@enny.gs", "pais": "Brasil", "momento": "Eu tive a sorte grande de viver vários momentos especiais com você, momentos que eu nunca vou esquecer. 🫶🏻🇧🇷  Mas existe um em específico que é o meu favorito: no “El After”, eu levei uma rosa vermelha para você como forma de agradecer pelas noites mais divertidas que eu já tive. Antes de entregá-la, criei coragem para dar um cheirinho e um beijinho na rosa. Você achou engraçado, colocou a mão no coração e deu risada.  Depois que eu entreguei, eu poderia ter imaginado qualquer reação, menos a que você teve. Você simplesmente fez o mesmo, deu um cheirinho e um beijinho na rosa. Eu fiquei tão feliz e, ao mesmo tempo, morrendo de vergonha.  Você fez uma referência exagerada, agradecendo, e eu fiz o mesmo. Depois disso, nós dois rimos muito.  E, para fechar com chave de ouro, não demorou para você tirar uma foto e postar nos stories do Instagram.  Obrigada por ter sido tão atencioso e gentil. Vou guardar esse momento com muito carinho. 🫶🏻🇧🇷", "midia": [{"id": "14xXwhzauPD6aOWbtHSiSGjxhGk5CQdfL", "tipo": "foto"}], "musicaLembra": "Beauty and a Beat — Justin Bieber feat. Nicki Minaj  Essa é a nossa música. Ela estava tocando quando aconteceu a nossa primeira interação, e desde então passou a ter um significado ainda mais especial para mim. 🫶🏻🇧🇷  Um trecho da música:  \"I wanna show you all the finer things in life, so just forget about the world, we young tonight. I'm comin' for ya, I'm comin' for ya.\" 🫶🏻🇧🇷", "musicaIndica": "Não é bem uma indicação, porque, como um bom V.I.P do Big Bang, eu sei que você já conhece. 🫶🏻🇧🇷   Mas uma das minhas músicas preferidas é: \"FXXK IT\""}, {"id": "br-moura-natana", "nome": "Moura Natana", "instagram": "@mouranataaa", "pais": "Brasil", "momento": "momento em que ele pegou meu celular e filmou para mim foi tudo", "midia": [{"id": "1XiNxNPJKmqqJjIzp7D7xWAUKIEeHBs1c", "tipo": "foto"}, {"id": "13LQuqfbLN29EmoFfjdq9-sEjwOGVjCeR", "tipo": "video"}], "musicaLembra": "We Like 2 Party", "musicaIndica": "The rose-Back to me"}, {"id": "br-cacau", "nome": "Cacau", "instagram": "@cacau_nsouzaa", "pais": "Brasil", "momento": "Meu primeiro contato com Marco,sua alegria e simpatia me iluminaram,me senti muito amada ❤️", "midia": [{"id": "1n4gEgqhjnb9F63zWlz5Q48sUq9-v2x-l", "tipo": "video"}], "musicaLembra": "We Like 2 Party- Bigbang", "musicaIndica": "Vampiro- Matue"}, {"id": "br-cissa", "nome": "Cissa", "instagram": "@cissaalves_", "pais": "Brasil", "momento": "Você pronunciando o meu nome sempre me deixa muito muito feliz!!! ☺️", "midia": [{"id": "1KHQveZ6e59fUJZBBA-T9p86It20yZX7C", "tipo": "video"}], "musicaLembra": "September Canção de Earth, Wind & Fire ‧ 1978", "musicaIndica": "24/7, 365 Elijah woods"}, {"id": "br-shirley", "nome": "Shirley 🌙", "instagram": "@_shirleycarlah", "pais": "Brasil", "momento": "Sim, no show em Recife dia 26.07.2026 Marcos, eu queria que você soubesse o quanto você é incrível. Tive a oportunidade de te ver aqui em Recife e você é simplesmente surreal! O carinho que você tem pelo público, a atenção, a forma como você interage com todos... sua presença no palco é fora de série, dá vontade de ficar ali para sempre te vendo tocar. Sua alegria, seu jeito de animar, você tocando, pulando, dançando, cantando e contagiando todo mundo com essa energia incomparável... Continue sendo sempre essa pessoa especial, que não mede esforços para atender a cada um que está ali pedindo uma foto ou um abraço. Quando te vi descendo do palco e indo para o meio da galera pra dançar e interagir com todos, foi ali que eu percebi que era naquele lugar que eu realmente deveria estar. Obrigada por ser quem você é. Espero que volte em breve para Recife, já estamos com saudades!", "midia": [{"id": "1VtNY1ZWWVLxOcO_hDHMymSmz000XO1OT", "tipo": "foto"}, {"id": "1EC7sruI-XVItTly4vXeX-YkqvLgxwVo4", "tipo": "video"}], "musicaLembra": "\"Fuck it all\"", "musicaIndica": "Dan + Shay, Justin Bieber - 10,000 Hours"}, {"id": "br-aninha", "nome": "Aninha", "instagram": "aninhaazeredo7", "pais": "Brasil", "momento": "A lembrança mais especial sempre vai ser sobre a forma com carinho que ele tratou os fãs no show do Rio", "midia": [{"id": "1TqBeAb0T657582ZNMgv-DIna31xR2Ir2", "tipo": "video"}, {"id": "1Tj2gPS-9g637vCXxHqt7ZgBtyUywXIym", "tipo": "video"}, {"id": "1HpP66vTwrfCX4ywlMPNqk7sw5-llvbjM", "tipo": "foto"}], "musicaLembra": "Chachachá- jósean log", "musicaIndica": "Never lot"}, {"id": "br-silvinha", "nome": "Silvinha", "instagram": "@silvinhacpd", "pais": "Brasil", "momento": "Não consegui me aproximar muito do Marco, mas até a distância, guardo em minha memória, cada imagem da participação como DJ no show do El Capitxn. Ter assistido o show do El Capitxn com a sua participação foi perfeito.", "midia": [], "musicaLembra": "Daechwita jundo com El Capitxn.", "musicaIndica": "Way back into Love"}, {"id": "br-larihmartins", "nome": "LarihMartins", "instagram": "@larii.martinsf", "pais": "Brasil", "momento": "Após o show do el capitxn, eles começaram a apresentação e eu estava colada no palco, e na empolgação ele deu bebida na boca da galera eu estava lá na frente  e fui prestigiada com este momento, inclusive fiquei apaixonada naquela tequila e infelizmente ela não vende no Brasil, no vídeo em questão que eu anexei abaixo eu sou mocinha de blusa listrada vermelho e preto 😅😅, tem um vídeo também que a kick the rules postou", "midia": [{"id": "1suX9Qae9RVnE1QCNJgmcYcwMpv83bdl8", "tipo": "video"}], "musicaLembra": "Bigbang - Bang bang bang", "musicaIndica": "Family affair - mary J. Blige ( gosto muito da vibe dessa música ) levanta até defunto 🤣🤣"}, {"id": "br-monique-resende", "nome": "Monique Resende", "instagram": "Niqueresende", "pais": "Brasil", "momento": "Ahh quando ele pegou minha bandeira Brasil/Coreia do sul e quando usou o chaveiro de golfinho que dei Minha bandeira Brasil/Coreia do sul e Chaveiro de Golfinho", "midia": [{"id": "1AXNfTH0IqzeHbO4WYpmm65H-jXdq9IvU", "tipo": "video"}, {"id": "1ZJT7pVRNdTExscFR4rP47uwthsTeS3aU", "tipo": "video"}], "musicaLembra": "", "musicaIndica": "Sequência feiticeira"}, {"id": "br-maia", "nome": "Maia", "instagram": "@sra.maiatarquino", "pais": "Brasil", "momento": "", "midia": [], "musicaLembra": "Go! - Cortis", "musicaIndica": "Lua - Ana Castela/ Alok / Hungria"}, {"id": "br-malex", "nome": "Malex", "instagram": "@mmmalexita", "pais": "Brasil", "momento": "Eu bebendo sendo que eu não bebo kkk Uma das melhores experiências do show foi conhecer quase todas as músicas do setlist. Isso me fez sentir que esse show tinha sido feito para mim e me permitiu aproveitar tudo ao máximo. \n\nE tem outra coisa que eu sei que nunca vou esquecer: eu, que não bebo álcool, terminei tomando um shot de tequila porque o Marco me ofereceu. \n\nFoi épico, completamente inesperado e, sem dúvida, um dos momentos mais memoráveis de toda essa experiência.", "midia": [], "musicaLembra": "We like 2 party - Bigbang", "musicaIndica": "ONE  - Swedish House Mafia"}, {"id": "br-bianca-m", "nome": "Bianca M.", "instagram": "@biancameira51", "pais": "Brasil", "momento": "Sim, o show em Porto Alegre (12/07/2026)", "midia": [{"id": "1C7kqLgc-EYuVIVSy3UqrNv2anSBoy12p", "tipo": "video"}, {"id": "1ht1ZG1k7-0g84CEqiAVWdaKwGQapxn_X", "tipo": "video"}, {"id": "1tCi7Y2d9kBpjzq4ZR-5xDNH4Qg-v6goy", "tipo": "video"}, {"id": "1SZmMna5U7qoYiZazG3tKRmBVVvCPdJqj", "tipo": "video"}, {"id": "1vHjEbP4pKYDAFGCz5a0ojeButxbZH8_L", "tipo": "video"}], "musicaLembra": "WE LIKE 2 PARTY - BIGBANG", "musicaIndica": "Só Os Loucos Sabem - Charlie Brown Jr."}, {"id": "br-jamistoker", "nome": "JamiStoker", "instagram": "@jami_stoker", "pais": "Brasil", "momento": "Queria me recordar da nossa foto juntos no Show de São Paulo, mas eu não lembro 🥲 3 fotos na galeria sem memória kkkkkkkk\n\nMeu momento especial sempre será a primeira vez que o encontrei no aeroporto e ele com toda a sua gentileza e sorriso radiante foi atencioso em pegar nosso presente e entregar pro Capi. Isso me marcou 🌸", "midia": [{"id": "1B4mSSwjsRYzLTFB_NuY4vcywUc3KbwG-", "tipo": "video"}, {"id": "197fz_Q-_cTB76excQz7a0O6l5oG8PBrL", "tipo": "foto"}, {"id": "144j_BY7_79mm07lXQ103i_3UrQrltLqt", "tipo": "foto"}, {"id": "104WTx-lIf0EnR8GhDvdy_MAcHQ0XvZip", "tipo": "foto"}], "musicaLembra": "Bad Boy - BIGBANG", "musicaIndica": "crossing field - LISA"}, {"id": "int-ally", "nome": "Ally", "instagram": "", "pais": "Colombia", "momento": "One of my favorite moments is your TikTok lives where you rate guys' photos.", "midia": [], "musicaLembra": "5SOS heartbreak girl", "musicaIndica": "Lost on you LP"}, {"id": "int-wings-of-capitxn", "nome": "Wings of Capitxn", "instagram": "", "pais": "Philippines", "momento": "EL CAPITXN was the second artist I have watched perform. At first, I actually didn't know them so well, but I thought that it would be a great opportunity to see them live. As the concert start, I have mixed feeling of nervous and happy at the same time. Then I saw these other three friends which are Marco, Arte, and Aidan on the stage along with EL, vibing with him. I don't know them yet, BUT! At the middle of the concert, there was this one dude out of nowhere who screamed, 'I LOVE JOLLIBEE' , and I ended up laughing so hard. Then it turns out, it was MARCO. Though it wasn't a memory specifically created only for me, I will never forget how that one phrase from MARCO made me laugh really hard.", "midia": [], "musicaLembra": "Big Bang- 'BAD BOY'", "musicaIndica": "I'll be missing you'"}, {"id": "int-rominacantero200", "nome": "Rominacantero200", "instagram": "Rominacantero200", "pais": "Argentina", "momento": "Sí hubo un momento en la que estuvimos en el show Y él salió con la bandera de Argentina cuando Argentina metía gol y Fue genial ver como gente de otros lugares tenían puesta la bandera de Argentina y la camiseta Argentina los amé", "midia": [{"id": "1VHNlCU3KCZAUwdlbHTSYXydiQsecpm1u", "tipo": "foto"}, {"id": "1PDR3WOXlfOySITxAPrWzRjYgX3lj8Nyx", "tipo": "foto"}], "musicaLembra": "Cuando escucho pop me recuerdan jaja", "musicaIndica": "Rkt de la argentina"}];


    /* =====================================================
       TRADUÇÕES DOS MOMENTOS
       (texto da fã no idioma original + tradução
       para os outros dois idiomas do site)
    ====================================================== */

    let traducoesMomentos = { "br-karoool": {"pt": "dia incrível que ele veio um simples gesto de coração deixou a gente feliz", "en": "incredible day he came \u2014 a simple heart gesture made us happy", "ko": "그가 왔던 놀라운 날, 작은 하트 몸짓 하나가 우리를 행복하게 만들었어요"}, "br-mandy-cunha": {"pt": "O show em Manaus, ele transformou um simples sábado à noite em uma festa enorme, espalhando alegria e carisma para todos. Nunca vou esquecer a energia incrível dele no palco, cantando, pulando, dançando... e fazendo todo mundo compartilhar a mesma energia que ele. Além de encantar todo mundo com a beleza dele, haha. Foi uma noite incrível que eu nunca vou esquecer. Ter a oportunidade de ver esse artista incrível tão de perto é definitivamente um dos melhores momentos da minha vida.", "en": "The show in Manaus, he transformed a simple Saturday night into a huge party, spreading joy and charisma to everyone. I'll never forget his incredible energy on stage, singing, jumping, dancing ...and making everyone share the same energy as him. Besides enchanting everyone with his beauty, haha. It was an incredible night that I will never forget. Having the opportunity to see this amazing artist so close is definitely one of my top moments in life.", "ko": "마나우스에서의 공연, 그는 평범한 토요일 밤을 거대한 파티로 바꾸며 모두에게 기쁨과 매력을 전했어요. 무대 위에서 노래하고, 뛰고, 춤추며 모두와 같은 에너지를 나누던 그의 놀라운 에너지를 절대 잊지 못할 거예요. 게다가 그의 아름다움으로 모두를 매혹시켰죠, 하하. 정말 잊을 수 없는 놀라운 밤이었어요. 이렇게 멋진 아티스트를 가까이에서 볼 수 있었던 건 제 인생 최고의 순간 중 하나임이 분명해요."}, "br-taina": {"pt": "Um dos momentos que guardo com mais carinho foi o dia em que te conheci pessoalmente. Naquele dia, pude sentir de perto o seu carinho e amor pelos fãs, e o seu coração sincero. Senti de verdade o quanto você valoriza cada fã. Aquele dia é uma das minhas memórias mais preciosas, e sempre que me lembro dele, me faz sorrir. ❤️", "en": "One of the moments I cherish most is the day I met you in person. That day, I could feel up close your kindness and love for the fans, and your sincere heart. I truly felt how much you value each and every fan. That day is one of my most precious memories, and whenever I think of it, it always makes me smile. ❤️", "ko": "가장 소중하게 간직하고 있는 순간 중 하나는 직접 당신을 만났던 날입니다. 그때 팬들을 향한 당신의 다정함과 사랑, 그리고 진심 어린 마음을 가까이에서 느낄 수 있었어요. 당신이 팬 한 사람 한 사람을 얼마나 소중하게 생각하는지 정말 느껴졌습니다.\n그날은 제게 가장 소중한 추억 중 하나이며, 떠올릴 때마다 언제나 미소를 짓게 만드는 기억입니다. ❤️"}, "br-emilly": {"pt": "Eu tive a sorte grande de viver vários momentos especiais com você, momentos que eu nunca vou esquecer. 🫶🏻🇧🇷  Mas existe um em específico que é o meu favorito: no “El After”, eu levei uma rosa vermelha para você como forma de agradecer pelas noites mais divertidas que eu já tive. Antes de entregá-la, criei coragem para dar um cheirinho e um beijinho na rosa. Você achou engraçado, colocou a mão no coração e deu risada.  Depois que eu entreguei, eu poderia ter imaginado qualquer reação, menos a que você teve. Você simplesmente fez o mesmo, deu um cheirinho e um beijinho na rosa. Eu fiquei tão feliz e, ao mesmo tempo, morrendo de vergonha.  Você fez uma referência exagerada, agradecendo, e eu fiz o mesmo. Depois disso, nós dois rimos muito.  E, para fechar com chave de ouro, não demorou para você tirar uma foto e postar nos stories do Instagram.  Obrigada por ter sido tão atencioso e gentil. Vou guardar esse momento com muito carinho. 🫶🏻🇧🇷", "en": "I was so lucky to live many special moments with you, moments I'll never forget. 🫶🏻🇧🇷 But there's one in particular that's my favorite: at 'El After', I brought you a red rose as a way to thank you for the most fun nights I've ever had. Before giving it to you, I gathered the courage to smell it and give it a little kiss. You thought it was funny, put your hand on your heart and laughed. After I gave it to you, I could have imagined any reaction, except the one you had. You simply did the same, smelled it and gave the rose a little kiss. I was so happy and, at the same time, dying of embarrassment. You made an exaggerated gesture of thanks, and I did the same. After that, we both laughed a lot. And, to top it all off, it didn't take long for you to take a photo and post it on your Instagram stories. Thank you for being so thoughtful and kind. I'll keep this moment with much love. 🫶🏻🇧🇷", "ko": "당신과 함께 여러 특별한 순간들을 보낼 수 있어 정말 행운이었어요. 절대 잊지 못할 순간들이에요. 🫶🏻🇧🇷 하지만 그중에서도 제가 가장 좋아하는 순간이 하나 있어요. 'El After'에서 지금까지 보낸 가장 즐거운 밤들에 대한 감사의 표시로 빨간 장미 한 송이를 가져갔어요. 드리기 전에 용기를 내어 장미 냄새를 맡고 살짝 입을 맞췄어요. 당신은 재미있다고 생각하며 가슴에 손을 얹고 웃었어요. 드린 뒤에는 어떤 반응이든 상상할 수 있었는데, 당신의 반응은 상상도 못 했어요. 당신은 그냥 똑같이 장미 냄새를 맡고 살짝 입을 맞췄어요. 저는 너무 행복하면서도 동시에 부끄러워 죽을 것 같았어요. 당신은 과장되게 감사를 표했고, 저도 똑같이 했어요. 그 뒤로 우리 둘 다 정말 많이 웃었어요. 그리고 마지막으로, 얼마 지나지 않아 당신은 사진을 찍어 인스타그램 스토리에 올렸어요. 그렇게 세심하고 친절하게 대해줘서 고마워요. 이 순간을 소중히 간직할게요. 🫶🏻🇧🇷"}, "br-moura-natana": {"pt": "momento em que ele pegou meu celular e filmou para mim foi tudo", "en": "the moment he took my phone and filmed for me, it was everything", "ko": "그가 제 휴대폰을 가져가서 저를 위해 촬영해준 순간, 정말 최고였어요"}, "br-cacau": {"pt": "Meu primeiro contato com Marco,sua alegria e simpatia me iluminaram,me senti muito amada ❤️", "en": "My first contact with Marco — his joy and kindness lit me up, I felt so loved ❤️", "ko": "마르코와의 첫 만남, 그의 기쁨과 다정함이 저를 밝혀줬어요. 정말 사랑받는다고 느꼈어요 ❤️"}, "br-cissa": {"pt": "Você pronunciando o meu nome sempre me deixa muito muito feliz!!! ☺️", "en": "You pronouncing my name always makes me so, so happy!!! ☺️", "ko": "당신이 제 이름을 발음해 주는 건 언제나 저를 정말 정말 행복하게 해요!!! ☺️"}, "br-shirley": {"pt": "Sim, no show em Recife dia 26.07.2026 Marcos, eu queria que você soubesse o quanto você é incrível. Tive a oportunidade de te ver aqui em Recife e você é simplesmente surreal! O carinho que você tem pelo público, a atenção, a forma como você interage com todos... sua presença no palco é fora de série, dá vontade de ficar ali para sempre te vendo tocar. Sua alegria, seu jeito de animar, você tocando, pulando, dançando, cantando e contagiando todo mundo com essa energia incomparável... Continue sendo sempre essa pessoa especial, que não mede esforços para atender a cada um que está ali pedindo uma foto ou um abraço. Quando te vi descendo do palco e indo para o meio da galera pra dançar e interagir com todos, foi ali que eu percebi que era naquele lugar que eu realmente deveria estar. Obrigada por ser quem você é. Espero que volte em breve para Recife, já estamos com saudades!", "en": "Yes, at the show in Recife on 26.07.2026. Marcos, I wanted you to know how amazing you are. I had the chance to see you here in Recife and you're simply unreal! The affection you have for the audience, the attention, the way you interact with everyone... your stage presence is out of this world, it makes me want to stay there forever watching you play. Your joy, your way of hyping everyone up, you playing, jumping, dancing, singing and infecting everyone with that incomparable energy... Keep on being this special person, who spares no effort to welcome everyone asking for a photo or a hug. When I saw you come down from the stage and go into the crowd to dance and interact with everyone, that's when I realized that was exactly where I was meant to be. Thank you for being who you are. I hope you come back to Recife soon, we already miss you!", "ko": "네, 2026년 7월 26일 헤시피 공연에서요. 마르코스, 당신이 얼마나 놀라운 사람인지 알았으면 좋겠어요. 헤시피에서 당신을 볼 수 있는 기회를 얻었는데, 당신은 정말 대단해요! 관객을 향한 당신의 애정, 세심함, 모두와 소통하는 방식... 당신의 무대 존재감은 정말 대단해서, 거기에 영원히 머물며 당신의 연주를 보고 싶게 만들어요. 당신의 기쁨, 모두를 들뜨게 하는 방식, 연주하고, 뛰고, 춤추고, 노래하며 그 누구와도 비교할 수 없는 에너지로 모두를 물들이는 모습... 사진이나 포옹을 원하는 모든 사람을 맞이하기 위해 노력을 아끼지 않는, 이렇게 특별한 사람으로 계속 있어주세요. 당신이 무대에서 내려와 관중 속으로 들어가 춤추고 모두와 소통하는 모습을 봤을 때, 바로 그곳이 제가 있어야 할 자리라는 걸 깨달았어요. 당신이 당신이어서 고마워요. 곧 헤시피에 다시 돌아오길 바라요, 벌써 그리워요!"}, "br-aninha": {"pt": "A lembrança mais especial sempre vai ser sobre a forma com carinho que ele tratou os fãs no show do Rio", "en": "The most special memory will always be the caring way he treated the fans at the Rio show", "ko": "가장 특별한 기억은 언제나 리우 공연에서 그가 팬들을 다정하게 대해준 모습일 거예요"}, "br-silvinha": {"pt": "Não consegui me aproximar muito do Marco, mas até a distância, guardo em minha memória, cada imagem da participação como DJ no show do El Capitxn. Ter assistido o show do El Capitxn com a sua participação foi perfeito.", "en": "I couldn't get very close to Marco, but even from a distance, I keep in my memory every image of his participation as a DJ at the El Capitxn show. Watching the El Capitxn show with his participation was perfect.", "ko": "마르코에게 가까이 다가갈 수는 없었지만, 멀리서라도 엘 카피튼 공연에서 DJ로 참여한 그의 모든 모습을 기억 속에 간직하고 있어요. 그의 참여와 함께 엘 카피튼 공연을 본 건 완벽했어요."}, "br-larihmartins": {"pt": "Após o show do el capitxn, eles começaram a apresentação e eu estava colada no palco, e na empolgação ele deu bebida na boca da galera eu estava lá na frente  e fui prestigiada com este momento, inclusive fiquei apaixonada naquela tequila e infelizmente ela não vende no Brasil, no vídeo em questão que eu anexei abaixo eu sou mocinha de blusa listrada vermelho e preto 😅😅, tem um vídeo também que a kick the rules postou", "en": "After the El Capitxn show, they started the performance and I was right up against the stage, and in the excitement he gave the crowd a drink in the mouth — I was right at the front and I was honored with this moment. I even fell in love with that tequila, and unfortunately it doesn't sell in Brazil. In the video I attached below, I'm the girl in the red and black striped shirt 😅😅. There's also a video that Kick The Rules posted.", "ko": "엘 카피튼 공연이 끝난 뒤, 그들이 공연을 시작했고 저는 무대에 딱 붙어 있었어요. 흥분한 나머지 그가 관중의 입에 술을 따라줬는데, 저는 맨 앞에 있었고 그 순간을 영광으로 받았어요. 그 테킬라에 반해버렸는데, 아쉽게도 브라질에서는 팔지 않아요. 아래에 첨부한 영상에서 저는 빨간색과 검은색 줄무늬 블라우스를 입은 여자예요 😅😅. 킥 더 룰스가 올린 영상도 있어요."}, "br-monique-resende": {"pt": "Ahh quando ele pegou minha bandeira Brasil/Coreia do sul e quando usou o chaveiro de golfinho que dei Minha bandeira Brasil/Coreia do sul e Chaveiro de Golfinho", "en": "Ahh, when he took my Brazil/South Korea flag and when he used the dolphin keychain I gave him. My Brazil/South Korea flag and Dolphin Keychain", "ko": "아, 그가 제 브라질/한국 국기를 가져갔을 때, 그리고 제가 준 돌고래 열쇠고리를 사용했을 때요. 제 브라질/한국 국기와 돌고래 열쇠고리"},  "br-malex": {"pt": "Eu bebendo sendo que eu não bebo kkk Uma das melhores experiências do show foi conhecer quase todas as músicas do setlist. Isso me fez sentir que esse show tinha sido feito para mim e me permitiu aproveitar tudo ao máximo. \n\nE tem outra coisa que eu sei que nunca vou esquecer: eu, que não bebo álcool, terminei tomando um shot de tequila porque o Marco me ofereceu. \n\nFoi épico, completamente inesperado e, sem dúvida, um dos momentos mais memoráveis de toda essa experiência.", "en": "Me drinking, even though I don't drink, haha. One of the best experiences of the show was knowing almost every song on the setlist. It made me feel like this show had been made for me and let me enjoy everything to the fullest.\n\nAnd there's something else I know I'll never forget: me, who doesn't drink alcohol, ended up taking a tequila shot because Marco offered it to me.\n\nIt was epic, completely unexpected and, without a doubt, one of the most memorable moments of this whole experience.", "ko": "저는 술을 안 마시는데 마시고 있다니, ㅋㅋㅋ. 공연에서 가장 좋았던 경험 중 하나는 셋리스트의 거의 모든 곡을 알고 있었다는 거예요. 이 공연이 저를 위해 만들어진 것 같았고, 모든 걸 최대한 즐길 수 있게 해줬어요.\n\n그리고 절대 잊지 못할 게 또 있어요. 술을 안 마시는 제가 마르코가 권해서 결국 테킬라 한 잔을 마셨다는 거예요.\n\n정말 대단했고, 완전히 예상 밖이었으며, 의심할 여지 없이 이 모든 경험에서 가장 기억에 남는 순간 중 하나였어요."}, "br-bianca-m": {"pt": "Sim, o show em Porto Alegre (12/07/2026)", "en": "Yes, the show in Porto Alegre (July 12, 2026)", "ko": "네, 포르투 알레그리 공연 (2026년 7월 12일)"}, "br-jamistoker": {"pt": "Queria me recordar da nossa foto juntos no Show de São Paulo, mas eu não lembro 🥲 3 fotos na galeria sem memória kkkkkkkk\n\nMeu momento especial sempre será a primeira vez que o encontrei no aeroporto e ele com toda a sua gentileza e sorriso radiante foi atencioso em pegar nosso presente e entregar pro Capi. Isso me marcou 🌸", "en": "I wanted to remember our photo together at the São Paulo show, but I don't remember 🥲 3 photos in the gallery with no memory hahaha\n\nMy special moment will always be the first time I met him at the airport — with all his kindness and radiant smile, he kindly took our gift and handed it to Capi. That stayed with me 🌸", "ko": "상파울루 공연에서 함께 찍은 사진을 떠올리고 싶었는데, 기억이 안 나요 🥲 갤러리에 사진 3장 있는데 기억이 없어요 ㅋㅋㅋㅋㅋㅋ\n\n제게 가장 특별한 순간은 공항에서 그를 처음 만난 순간이 언제나 될 거예요. 그는 다정함과 환한 미소로 우리의 선물을 받아 카피에게 전달해 주었어요. 그 순간이 제 마음에 남았어요 🌸"}, "int-marcel": {"pt": "Esse momento do show do ElCapitxn! Amei ♡", "en": "This moment from ElCapitxn's concert! loved it♡", "ko": "엘 카피튼 콘서트에서의 이 순간! 정말 좋았어요♡"}, "int-ally": {"pt": "Um dos meus momentos favoritos são as suas lives no TikTok em que você avalia fotos de caras.", "en": "One of my favorite moments is your TikTok lives where you rate guys' photos.", "ko": "제가 가장 좋아하는 순간 중 하나는 당신이 틱톡 라이브에서 남자들 사진을 평가하는 거예요."}, "int-wings-of-capitxn": {"pt": "O EL CAPITXN foi o segundo artista que vi se apresentar. No começo, eu não os conhecia tão bem, mas achei que seria uma ótima oportunidade de vê-los ao vivo. Quando o show começou, eu estava com sentimentos mistos de nervosismo e felicidade ao mesmo tempo. Aí vi esses outros três amigos, que são o Marco, o Arte e o Aidan, no palco junto com o EL, curtindo com ele. Eu ainda não os conhecia, MAS! No meio do show, um cara do nada gritou: 'I LOVE JOLLIBEE', e eu acabei rindo muito. Aí descobri que era o MARCO. Mesmo não sendo uma memória criada só para mim, nunca vou esquecer como aquela frase do MARCO me fez rir muito.", "en": "EL CAPITXN was the second artist I have watched perform. At first, I actually didn't know them so well, but I thought that it would be a great opportunity to see them live. As the concert start, I have mixed feeling of nervous and happy at the same time. Then I saw these other three friends which are Marco, Arte, and Aidan on the stage along with EL, vibing with him. I don't know them yet, BUT! At the middle of the concert, there was this one dude out of nowhere who screamed, 'I LOVE JOLLIBEE' , and I ended up laughing so hard. Then it turns out, it was MARCO. Though it wasn't a memory specifically created only for me, I will never forget how that one phrase from MARCO made me laugh really hard.", "ko": "엘 카피튼은 제가 공연을 본 두 번째 아티스트였어요. 처음에는 그들을 잘 몰랐지만, 라이브로 볼 수 있는 좋은 기회라고 생각했어요. 콘서트가 시작되자 긴장과 행복이 뒤섞인 기분이었어요. 그러다 무대에서 EL과 함께 분위기를 즐기고 있는 마르코, 아르테, 에이단이라는 세 명의 다른 친구들을 봤어요. 저는 그들을 아직 몰랐어요. 그런데! 콘서트 중간에 갑자기 한 남자가 'I LOVE JOLLIBEE'라고 외쳤고, 저는 너무 웃었어요. 알고 보니 그게 마르코였어요. 저만을 위해 만들어진 기억은 아니었지만, 마르코의 그 한마디가 저를 얼마나 크게 웃게 했는지 절대 잊지 못할 거예요."}, "int-deobi": {"pt": "A festa em Bochum!", "en": "The party in Bochum!", "ko": "보훔에서의 파티!"}, "int-rominacantero200": {"pt": "Sim, teve um momento em que estávamos no show e ele saiu com a bandeira da Argentina sempre que a Argentina fazia gol. Foi incrível ver como pessoas de outros lugares estavam com a bandeira da Argentina e a camisa da Argentina, amei eles.", "en": "Yes, there was a moment when we were at the show and he came out with the Argentina flag whenever Argentina scored a goal. It was amazing to see how people from other places had the Argentina flag and were wearing the Argentina jersey, I loved them.", "ko": "네, 공연 중에 아르헨티나가 골을 넣을 때마다 그가 아르헨티나 국기를 들고 나온 순간이 있었어요. 다른 곳에서 온 사람들이 아르헨티나 국기를 들고 아르헨티나 유니폼을 입고 있는 걸 보는 게 정말 멋졌어요. 그 사람들이 정말 사랑스러웠어요."}, "int-sara-valiente-argentina": {"pt": "Você encheu meu coração de alegria no momento certo da minha vida 🥹🫶", "en": "You filled my heart with joy at just the right moment in my life 🥹🫶", "ko": "제 인생의 딱 맞는 순간에 제 마음을 기쁨으로 채워줬어요 🥹🫶"}};


    const LIMITE_TEXTO = 110;

    /* Miniaturas hospedadas no proprio site (sem depender do Drive).
       Se faltar alguma no futuro, cai para a miniatura do Drive. */
    function miniaturaLocal(id) {
        return "memorias/miniaturas/" + id + ".jpg";
    }
    function comFallbackDrive(img, id) {
        img.addEventListener("error", function aoErrar() {
            img.removeEventListener("error", aoErrar);
            img.src = "https://drive.google.com/thumbnail?id=" + id + "&sz=w800";
        });
    }
    const ehComputador = () =>
        window.matchMedia("(min-width: 701px)").matches;


    /* Fotos hospedadas no site (qualidade original).
       id do arquivo no Drive -> caminho no repositorio. */
    let FOTOS_LOCAIS = {
        "1HpP66vTwrfCX4ywlMPNqk7sw5-llvbjM": "memorias/fotos/aninha.jpg",
        "1VtNY1ZWWVLxOcO_hDHMymSmz000XO1OT": "memorias/fotos/shirley.jpg",
        "1XiNxNPJKmqqJjIzp7D7xWAUKIEeHBs1c": "memorias/fotos/moura.jpg",
        "14xXwhzauPD6aOWbtHSiSGjxhGk5CQdfL": "memorias/fotos/emilly-rosa.webp",
        "1F7-spqwBc9XO5snFMVnbaPjBt2EihXsz": "memorias/fotos/aline-1.jpg",
        "1RjcfE70_QwBp6B-HAY3Rshul-C0K1ndX": "memorias/fotos/aline-2.jpg",
        "197fz_Q-_cTB76excQz7a0O6l5oG8PBrL": "memorias/fotos/197fz_Q-_cTB76excQz7a0O6l5oG8PBrL.jpg",
        "144j_BY7_79mm07lXQ103i_3UrQrltLqt": "memorias/fotos/144j_BY7_79mm07lXQ103i_3UrQrltLqt.jpg",
        "104WTx-lIf0EnR8GhDvdy_MAcHQ0XvZip": "memorias/fotos/104WTx-lIf0EnR8GhDvdy_MAcHQ0XvZip.jpg",
        "1VHNlCU3KCZAUwdlbHTSYXydiQsecpm1u": "memorias/fotos/1VHNlCU3KCZAUwdlbHTSYXydiQsecpm1u.jpg",
        "1PDR3WOXlfOySITxAPrWzRjYgX3lj8Nyx": "memorias/fotos/1PDR3WOXlfOySITxAPrWzRjYgX3lj8Nyx.jpg",
        "1wqX1maP5vSLz1M4WOtApacHz4s1dKT3t": "memorias/fotos/1wqX1maP5vSLz1M4WOtApacHz4s1dKT3t.jpg",
        "1Gw-quirKquuMTvWRW7Fu0wa-x42KS8sj": "memorias/fotos/1Gw-quirKquuMTvWRW7Fu0wa-x42KS8sj.jpg"
    };


    /* Videos hospedados no site (qualidade original).
       id do arquivo no Drive -> caminho no repositorio.
       Quando houver arquivo local, o video toca no player
       nativo do navegador, sem depender do player do Drive
       (que so funciona para quem esta logado no Google). */
    let VIDEOS_LOCAIS = {
        "1VaYsA5uhP-9KITmXp6roAy5bOUlHYlZ9": "memorias/videos/1VaYsA5uhP-9KITmXp6roAy5bOUlHYlZ9.mp4",
        "1VXpJALlLfUjsz9GfUndt3Y6u0A5vVmqN": "memorias/videos/1VXpJALlLfUjsz9GfUndt3Y6u0A5vVmqN.mp4",
        "1iyoclFM6tH68-WyCzGEqlmk6IawbCEqM": "memorias/videos/1iyoclFM6tH68-WyCzGEqlmk6IawbCEqM.mp4",
        "1ZZnIaNJnTHpy0O3PQUAVNXItkQMuuU9H": "memorias/videos/1ZZnIaNJnTHpy0O3PQUAVNXItkQMuuU9H.mp4",
        "152jhEfXpvI4ImnU1-SQNCmHmjQgzeMU-": "memorias/videos/152jhEfXpvI4ImnU1-SQNCmHmjQgzeMU-.mp4",
        "13LQuqfbLN29EmoFfjdq9-sEjwOGVjCeR": "memorias/videos/13LQuqfbLN29EmoFfjdq9-sEjwOGVjCeR.mp4",
        "1n4gEgqhjnb9F63zWlz5Q48sUq9-v2x-l": "memorias/videos/1n4gEgqhjnb9F63zWlz5Q48sUq9-v2x-l.mp4",
        "1KHQveZ6e59fUJZBBA-T9p86It20yZX7C": "memorias/videos/1KHQveZ6e59fUJZBBA-T9p86It20yZX7C.mp4",
        "1EC7sruI-XVItTly4vXeX-YkqvLgxwVo4": "memorias/videos/1EC7sruI-XVItTly4vXeX-YkqvLgxwVo4.mp4",
        "1TqBeAb0T657582ZNMgv-DIna31xR2Ir2": "memorias/videos/1TqBeAb0T657582ZNMgv-DIna31xR2Ir2.mp4",
        "1Tj2gPS-9g637vCXxHqt7ZgBtyUywXIym": "memorias/videos/1Tj2gPS-9g637vCXxHqt7ZgBtyUywXIym.mp4",
        "1suX9Qae9RVnE1QCNJgmcYcwMpv83bdl8": "memorias/videos/1suX9Qae9RVnE1QCNJgmcYcwMpv83bdl8.mp4",
        "1AXNfTH0IqzeHbO4WYpmm65H-jXdq9IvU": "memorias/videos/1AXNfTH0IqzeHbO4WYpmm65H-jXdq9IvU.mp4",
        "1ZJT7pVRNdTExscFR4rP47uwthsTeS3aU": "memorias/videos/1ZJT7pVRNdTExscFR4rP47uwthsTeS3aU.mp4",
        "1C7kqLgc-EYuVIVSy3UqrNv2anSBoy12p": "memorias/videos/1C7kqLgc-EYuVIVSy3UqrNv2anSBoy12p.mp4",
        "1ht1ZG1k7-0g84CEqiAVWdaKwGQapxn_X": "memorias/videos/1ht1ZG1k7-0g84CEqiAVWdaKwGQapxn_X.mp4",
        "1tCi7Y2d9kBpjzq4ZR-5xDNH4Qg-v6goy": "memorias/videos/1tCi7Y2d9kBpjzq4ZR-5xDNH4Qg-v6goy.mp4",
        "1SZmMna5U7qoYiZazG3tKRmBVVvCPdJqj": "memorias/videos/1SZmMna5U7qoYiZazG3tKRmBVVvCPdJqj.mp4",
        "1vHjEbP4pKYDAFGCz5a0ojeButxbZH8_L": "memorias/videos/1vHjEbP4pKYDAFGCz5a0ojeButxbZH8_L.mp4",
        "1B4mSSwjsRYzLTFB_NuY4vcywUc3KbwG-": "memorias/videos/1B4mSSwjsRYzLTFB_NuY4vcywUc3KbwG-.mp4"
    };


    /* =====================================================
       MÚSICAS — título limpo, nota traduzida, YouTube direto
       Chave: "lembra-<id>" ou "indica-<id>".
       youtube: id do vídeo (abre direto); null = busca.
    ====================================================== */

    let MUSICAS_LIMPAS =     {
        "lembra-br-karoool": {
            "titulo": "Todas que ele tocou como DJ no dia",
            "youtube": null,
            "semMusica": true
        },
        "lembra-br-mandy-cunha": {
            "titulo": "Eternal Sunshine — Ateez",
            "nota": {
                "pt": "(Momentos felizes e de conversar sobre coisas boas)",
                "en": "(Happy and talk about good moments)",
                "ko": "(행복하고 좋은 순간들에 대해 이야기해요)"
            },
            "youtube": "WJgTnDAmJHc",
            "apple": "https://music.apple.com/br/album/eternal-sunshine/1584929835?i=1584929836&uo=4",
            "spotify": "https://open.spotify.com/track/76mWY4B10RpcuxsA4nfqp3"
        },
        "lembra-br-taina": {
            "titulo": "We Like 2 Party — BIGBANG",
            "youtube": "oFmfi1vM7co",
            "apple": "https://music.apple.com/br/album/we-like-2-party/1313175579?i=1313176087&uo=4",
            "spotify": "https://open.spotify.com/track/4mXEyvBmSPjS0SywQWWiwe"
        },
        "lembra-br-emilly": {
            "titulo": "Beauty and a Beat — Justin Bieber feat. Nicki Minaj",
            "nota": {
                "pt": "Essa é a nossa música. Ela estava tocando quando aconteceu a nossa primeira interação, e desde então passou a ter um significado ainda mais especial para mim. 🫶🏻🇧🇷 Um trecho da música: \"I wanna show you all the finer things in life, so just forget about the world, we young tonight. I'm comin' for ya, I'm comin' for ya.\" 🫶🏻🇧🇷",
                "en": "This is our song. It was playing during our first interaction, and since then it has taken on an even more special meaning for me. 🫶🏻🇧🇷 A part of the song: \"I wanna show you all the finer things in life, so just forget about the world, we young tonight. I'm comin' for ya, I'm comin' for ya.\" 🫶🏻🇧🇷",
                "ko": "이건 우리 노래예요. 처음 교류가 있었을 때 흘러나오던 노래이고, 그때부터 제게 더욱 특별한 의미가 되었어요. 🫶🏻🇧🇷 노래의 한 부분: \"I wanna show you all the finer things in life, so just forget about the world, we young tonight. I'm comin' for ya, I'm comin' for ya.\" 🫶🏻🇧🇷"
            },
            "youtube": "Ys7-6_t7OEQ",
            "apple": "https://music.apple.com/br/album/beauty-and-a-beat-feat-nicki-minaj/1440804754?i=1440805856&uo=4",
            "spotify": "https://open.spotify.com/track/190jyVPHYjAqEaOGmMzdyk"
        },
        "lembra-br-moura-natana": {
            "titulo": "We Like 2 Party — BIGBANG",
            "youtube": "oFmfi1vM7co",
            "apple": "https://music.apple.com/br/album/we-like-2-party/1313175579?i=1313176087&uo=4",
            "spotify": "https://open.spotify.com/track/4mXEyvBmSPjS0SywQWWiwe"
        },
        "lembra-br-cacau": {
            "titulo": "We Like 2 Party — BIGBANG",
            "youtube": "oFmfi1vM7co",
            "apple": "https://music.apple.com/br/album/we-like-2-party/1313175579?i=1313176087&uo=4",
            "spotify": "https://open.spotify.com/track/4mXEyvBmSPjS0SywQWWiwe"
        },
        "lembra-br-cissa": {
            "titulo": "September — Earth, Wind & Fire (1978)",
            "youtube": "Gs069dndIYk",
            "apple": "https://music.apple.com/br/album/september/1456444801?i=1456444818&uo=4",
            "spotify": "https://open.spotify.com/track/3kXoKlD84c6OmIcOLfrfEs"
        },
        "lembra-br-shirley": {
            "titulo": "Fuck It All",
            "semMusica": true
        },
        "lembra-br-aninha": {
            "titulo": "Chachachá — Jósean Log",
            "youtube": "bBbTuxV0RqA",
            "apple": "https://music.apple.com/br/album/chachach%C3%A1/1224227698?i=1224228205&uo=4",
            "spotify": "https://open.spotify.com/track/6aommJFM8i3iT4inKuDSXh"
        },
        "lembra-br-silvinha": {
            "titulo": "Daechwita — Agust D (com El Capitxn)",
            "youtube": "qGjAWJ2zWWI",
            "spotify": "https://open.spotify.com/track/0H4ugk6rhnXmTl47ayy9O5"
        },
        "lembra-br-larihmartins": {
            "titulo": "Bang Bang Bang — BIGBANG",
            "youtube": "2ips2mM7Zqw",
            "apple": "https://music.apple.com/br/album/bang-bang-bang/1313175579?i=1313176083&uo=4",
            "spotify": "https://open.spotify.com/track/6iu311jZAJFLPgoIWgrA72"
        },
        "lembra-br-maia": {
            "titulo": "Go! — Cortis",
            "youtube": "WXS-o57VJ5w",
            "apple": "https://music.apple.com/br/album/go/1832031331?i=1832031336&uo=4",
            "spotify": "https://open.spotify.com/track/6OWWZtNQORY1McaZmOrwhc"
        },
        "lembra-br-malex": {
            "titulo": "We Like 2 Party — BIGBANG",
            "youtube": "oFmfi1vM7co",
            "apple": "https://music.apple.com/br/album/we-like-2-party/1313175579?i=1313176087&uo=4",
            "spotify": "https://open.spotify.com/track/4mXEyvBmSPjS0SywQWWiwe"
        },
        "lembra-br-bianca-m": {
            "titulo": "We Like 2 Party — BIGBANG",
            "youtube": "oFmfi1vM7co",
            "apple": "https://music.apple.com/br/album/we-like-2-party/1313175579?i=1313176087&uo=4",
            "spotify": "https://open.spotify.com/track/4mXEyvBmSPjS0SywQWWiwe"
        },
        "lembra-br-jamistoker": {
            "titulo": "Bad Boy — BIGBANG",
            "youtube": "1qnV55LUFVM",
            "apple": "https://music.apple.com/br/album/bad-boy/1337456879?i=1337456889&uo=4",
            "spotify": "https://open.spotify.com/track/79JjevZxTK4DKntcVbfrOv"
        },
        "lembra-int-ally": {
            "titulo": "Heartbreak Girl — 5 Seconds of Summer",
            "youtube": "RLLEB4Ac3Hg",
            "apple": "https://music.apple.com/br/album/heartbreak-girl/1440985849?i=1440985862&uo=4",
            "spotify": "https://open.spotify.com/track/4V84hb0KLUwGgLoXfX0YMa"
        },
        "lembra-int-wings-of-capitxn": {
            "titulo": "Bad Boy — BIGBANG",
            "youtube": "1qnV55LUFVM",
            "apple": "https://music.apple.com/br/album/bad-boy/1337456879?i=1337456889&uo=4",
            "spotify": "https://open.spotify.com/track/79JjevZxTK4DKntcVbfrOv"
        },
        "lembra-int-rominacantero200": {
            "titulo": "Cuando escucho pop me recuerdan",
            "youtube": null,
            "semMusica": true
        },
        "indica-br-aline-lee": {
            "titulo": "Janeiro — Não Ao Futebol Moderno",
            "youtube": "ou3oUoqlfVo",
            "apple": "https://music.apple.com/br/album/janeiro/1139085657?i=1139085797&uo=4",
            "spotify": "https://open.spotify.com/track/5V6bbV9ddm799GcsLUZi3r"
        },
        "indica-br-karoool": {
            "titulo": "Dimple — BTS",
            "youtube": "BGQveM9aiBM",
            "apple": "https://music.apple.com/br/album/dimple/1598730614?i=1598730626&uo=4",
            "spotify": "https://open.spotify.com/track/1rLkzFZdokhx6Wcs80uvnw"
        },
        "indica-br-mandy-cunha": {
            "titulo": "Enough — Ateez",
            "nota": {
                "pt": "(Lembre-se de que sempre estarei aqui por você)",
                "en": "(Remember that I will always be here for you)",
                "ko": "(내가 항상 네 곁에 있을 거라는 걸 기억해)"
            },
            "youtube": "7fg1n7KCnJg",
            "apple": "https://music.apple.com/br/album/enough/1778026618?i=1778027000&uo=4",
            "spotify": "https://open.spotify.com/track/4cqRtjB3wOr1LCKiqsWJhY"
        },
        "indica-br-taina": {
            "titulo": "Love Myself — BTS",
            "nota": {
                "pt": "Que essa música sempre te lembre com carinho de se amar, se cuidar e nunca esquecer o quanto você é precioso. ❤️",
                "en": "I hope this song always gently reminds you to love yourself, take care of yourself, and never forget how precious you are. ❤️",
                "ko": "이 노래가 언제나 당신에게 스스로를 사랑하고, 자신을 잘 돌보며, 얼마나 소중한 사람인지를 잊지 않도록 따뜻하게 일깨워 주기를 바랍니다. ❤️"
            },
            "youtube": "o_SYttJm0SE",
            "apple": "https://music.apple.com/br/album/answer-love-myself/1598730614?i=1598730982&uo=4",
            "spotify": "https://open.spotify.com/track/4eVkn18rN4GguUWOsR6Use"
        },
        "indica-br-emilly": {
            "titulo": "FXXK IT — BIGBANG",
            "nota": {
                "pt": "Não é bem uma indicação, porque, como um bom V.I.P do Big Bang, eu sei que você já conhece. 🫶🏻🇧🇷 Mas uma das minhas músicas preferidas é: \"FXXK IT\"",
                "en": "It's not really a recommendation, because, as a good BIGBANG V.I.P, I know you already know it. 🫶🏻🇧🇷 But one of my favorite songs is: \"FXXK IT\"",
                "ko": "추천이라고 하기엔, 빅뱅의 좋은 V.I.P로서 당신이 이미 알고 있다는 걸 알아요. 🫶🏻🇧🇷 그래도 제가 가장 좋아하는 노래 중 하나는 \"FXXK IT\"예요"
            },
            "youtube": "iIPH8LFYFRk",
            "apple": "https://music.apple.com/br/album/fxxk-it/1313175579?i=1313176077&uo=4",
            "spotify": "https://open.spotify.com/track/4qTysgid6tdondU8lf2i0P"
        },
        "indica-br-moura-natana": {
            "titulo": "Back To Me — The Rose",
            "youtube": "fuzLp9gDcwY",
            "apple": "https://music.apple.com/br/album/back-to-me/1869441621?i=1869441622&uo=4",
            "spotify": "https://open.spotify.com/track/4eZpe6SMJQIqAU9VJI84oD"
        },
        "indica-br-cacau": {
            "titulo": "Vampiro — Matuê",
            "youtube": "TKqa-ZXGKYA",
            "apple": "https://music.apple.com/br/album/vampiro/1605400390?i=1605400395&uo=4",
            "spotify": "https://open.spotify.com/track/6bTdZ7xfKp3NqqADJ8HLyj"
        },
        "indica-br-cissa": {
            "titulo": "24/7, 365 — Elijah Woods",
            "youtube": "r8EVmdyJp-M",
            "apple": "https://music.apple.com/br/album/24-7-365/1873405964?i=1873405969&uo=4",
            "spotify": "https://open.spotify.com/track/05QUYSOApWLr8oBbpONl7p"
        },
        "indica-br-shirley": {
            "titulo": "10,000 Hours — Dan + Shay, Justin Bieber",
            "youtube": "Y2E71oe0aSM",
            "apple": "https://music.apple.com/br/album/10-000-hours/1481229016?i=1481229017&uo=4",
            "spotify": "https://open.spotify.com/track/2wrJq5XKLnmhRXHIAf9xBa"
        },
        "indica-br-aninha": {
            "titulo": "Never Lot",
            "youtube": null
        },
        "indica-br-silvinha": {
            "titulo": "Way Back Into Love",
            "youtube": "Czv03J32ho4",
            "apple": "https://music.apple.com/br/album/way-back-into-love/214509717?i=214511075&uo=4",
            "spotify": "https://open.spotify.com/track/0zYP35FfMItfaP6c9gcQZB"
        },
        "indica-br-larihmartins": {
            "titulo": "Family Affair — Mary J. Blige",
            "nota": {
                "pt": "Gosto muito da vibe dessa música, levanta até defunto 🤣🤣",
                "en": "I really like the vibe of this song — it could raise the dead 🤣🤣",
                "ko": "이 노래 분위기 정말 좋아요. 죽은 사람도 벌떡 일으킬 정도예요 🤣🤣"
            },
            "youtube": "znlFu_lemsU",
            "apple": "https://music.apple.com/br/album/family-affair/1440817211?i=1440817530&uo=4",
            "spotify": "https://open.spotify.com/track/3aw9iWUQ3VrPQltgwvN9Xu"
        },
        "indica-br-monique-resende": {
            "titulo": "Sequência Feiticeira",
            "youtube": "_zKnEm9xPWw",
            "spotify": "https://open.spotify.com/track/1JUmsSEfVwhdJCVBG83XGU"
        },
        "indica-br-maia": {
            "titulo": "Lua — Ana Castela, Alok, Hungria",
            "youtube": "2OutJUdvwGY",
            "apple": "https://music.apple.com/br/album/lua-feat-alok/1730017156?i=1730017368&uo=4",
            "spotify": "https://open.spotify.com/track/6r6wTVl7sBndpdlzBSEYnF"
        },
        "indica-br-malex": {
            "titulo": "One — Swedish House Mafia",
            "youtube": "PkQ5rEJaTmk",
            "apple": "https://music.apple.com/br/album/one/6798738561?i=6798739054&uo=4",
            "spotify": "https://open.spotify.com/track/41KPpw0EZCytxNkmEMJVgr"
        },
        "indica-br-bianca-m": {
            "titulo": "Só Os Loucos Sabem — Charlie Brown Jr.",
            "youtube": "JRJj4z-prvM",
            "apple": "https://music.apple.com/br/album/s%C3%B3-os-loucos-sabem/407979439?i=407979472&uo=4",
            "spotify": "https://open.spotify.com/track/3nI0piSOxAik2RCpHGloB7"
        },
        "indica-br-jamistoker": {
            "titulo": "Crossing Field — LiSA",
            "youtube": "KId6eunoiWk"
        },
        "indica-int-ally": {
            "titulo": "Lost On You — LP",
            "youtube": "hn3wJ1_1Zsg",
            "apple": "https://music.apple.com/br/album/lost-on-you/1710222871?i=1710222882&uo=4",
            "spotify": "https://open.spotify.com/track/40x5K8xyIWVmSeUrYjj0os"
        },
        "indica-int-wings-of-capitxn": {
            "titulo": "I'll Be Missing You",
            "youtube": "xFGcbMmBNlg",
            "apple": "https://music.apple.com/br/album/ill-be-missing-you-feat-faith-evans-112/80969514?i=80969486&uo=4",
            "spotify": "https://open.spotify.com/track/1yy2DlSDtEt90d54rPDPXz"
        },
        "indica-int-rominacantero200": {
            "titulo": "RKT de la Argentina",
            "youtube": null
        },


    };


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

            titulo:
                "추억",

            subtitulo:
                "기억하고 싶은 것: 당신을 떠올리게 하는 순간, 사진, 영상, 그리고 음악.",

            momentos:
                "순간들",

            musicas:
                "음악",

            musicasLembram:
                "당신을 떠올리게 하는 노래",

            musicasIndicadas:
                "당신에게 추천하는 노래",

            playlists:
                "플레이리스트",

            musicaAnterior:
                "‹ 이전",

            musicaProxima:
                "다음 ›",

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
                "ADM DA @fanpage.d.marco",

            alertaDownload:
                "파일을 다운로드해서 갤러리에 저장하고 최고의 화질로 보세요. 사이트에서 일부 비디오를 압축하지만, 다운로드하면 원래 화질 그대로입니다.",

            baixar:
                "다운로드"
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

            titulo:
                "Memórias",

            subtitulo:
                "O que queremos relembrar: momentos, fotos, vídeos e músicas que nos fazem lembrar de você.",

            momentos:
                "Momentos",

            musicas:
                "Músicas",

            musicasLembram:
                "Músicas que me lembram você",

            musicasIndicadas:
                "Músicas que indico para você",

            playlists:
                "Playlists",

            musicaAnterior:
                "‹ Anterior",

            musicaProxima:
                "Próxima ›",

            progresso:
                "{vistos} de {total} momentos vistos",

            progressoTodos:
                "Você viu todos os momentos ✦",

            alertaDownload:
                "Baixe o arquivo para guardar na sua galeria e ver com a melhor qualidade. Alguns vídeos o site comprime, mas no download a qualidade é a original.",

            baixar:
                "Baixar",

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

            titulo:
                "Memories",

            subtitulo:
                "What we want to remember: moments, photos, videos and songs that remind us of you.",

            momentos:
                "Moments",

            musicas:
                "Music",

            musicasLembram:
                "Songs that remind me of you",

            musicasIndicadas:
                "Songs I recommend for you",

            playlists:
                "Playlists",

            musicaAnterior:
                "‹ Previous",

            musicaProxima:
                "Next ›",

            progresso:
                "{vistos} of {total} moments seen",

            progressoTodos:
                "You've seen all the moments ✦",

            alertaDownload:
                "Download the file to save it in your gallery and watch it in the best quality. The site compresses some videos, but the download keeps the original quality.",

            baixar:
                "Download",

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
                "ADM DA @fanpage.d.marco"
        }

    };


    const POR_PAGINA_MUSICAS = 3;

    const paginaMusicas = {
        lembra: 1,
        indica: 1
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
       TEXTO DO MOMENTO NO IDIOMA ESCOLHIDO
    ====================================================== */

    function textoMomento(momento) {

        const trad = traducoesMomentos[momento.id];

        if (trad && trad[idiomaAtual]) {
            return trad[idiomaAtual];
        }

        return momento.momento || "";

    }


    /* Momento sem texto e sem midia (ex.: Maia):
       nao aparece na lista de Momentos. */
    function temConteudoMomento(momento) {
        const texto = (textoMomento(momento) || "").trim();
        return texto !== "" ||
            (momento.midia && momento.midia.length > 0);
    }


    const itensMomentos = [];


    function aplicarTextoMomento(item) {

        const textoCompleto =
            textoMomento(item.momento);

        /* Sem texto (ex.: so midia): esconde a
           descricao e o botao, sem deixar espaco vazio. */
        const vazio =
            !textoCompleto || !textoCompleto.trim();

        item.descricao.style.display =
            vazio ? "none" : "";

        const semMidia = !item.momento.midia || item.momento.midia.length === 0;
        const limite = ehComputador()
            ? (semMidia ? 250 : 110)
            : LIMITE_TEXTO;
        const longo =
            textoCompleto.length > limite ||
            (ehComputador() && !semMidia && textoCompleto.length > 70);

        item.descricao.textContent =
            (!longo || (item.expandido && !ehComputador()))
                ? textoCompleto
                : textoCompleto.slice(0, limite) + "\u2026";

        if (item.botao) {

            item.botao.style.display =
                (vazio || !longo) ? "none" : "";

            item.botao.textContent = item.expandido
                ? t("verMenos")
                : t("verMais");

        }

    }



    /* Janela de texto completo (somente computador). */
    let janelaMomento = null;
    function fecharJanelaMomento() {
        if (janelaMomento) janelaMomento.classList.remove("aberto");
    }
    function abrirJanelaMomento(momento, cartao) {
        if (!janelaMomento) {
            janelaMomento = document.createElement("div");
            janelaMomento.className = "janela-momento";
            janelaMomento.innerHTML =
                '<div class="janela-momento-caixa">' +
                '<button type="button" class="janela-momento-fechar" aria-label="Fechar">\u2715</button>' +
                '<h3 class="janela-momento-nome"></h3>' +
                '<div class="janela-momento-midia"></div>' +
                '<p class="janela-momento-texto"></p>' +
                '<div class="janela-momento-etiqueta"></div></div>';
            janelaMomento.addEventListener("click", e => {
                if (e.target === janelaMomento) fecharJanelaMomento();
            });
            janelaMomento.querySelector(".janela-momento-fechar")
                .addEventListener("click", fecharJanelaMomento);
            document.addEventListener("keydown", e => {
                if (e.key === "Escape") fecharJanelaMomento();
            });
            document.body.appendChild(janelaMomento);
        }
        janelaMomento.querySelector(".janela-momento-nome").textContent =
            momento.nome + " \u2022 " + momento.pais;
        janelaMomento.querySelector(".janela-momento-texto").textContent =
            textoMomento(momento);
        janelaMomento.querySelector(".janela-momento-etiqueta").textContent =
            etiquetaMomento(momento);
        const caixaMidia = janelaMomento.querySelector(".janela-momento-midia");
        caixaMidia.innerHTML = "";
        (momento.midia || []).forEach((item, indice) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "janela-momento-mini";
            const img = document.createElement("img");
            img.src = miniaturaLocal(item.id);
            comFallbackDrive(img, item.id);
            img.alt = "";
            b.appendChild(img);
            if (item.tipo === "video") {
                const ic = document.createElement("span");
                ic.className = "momento-video-icone";
                ic.textContent = "\u25b6";
                b.appendChild(ic);
            }
            b.addEventListener("click", () =>
                abrirGaleria(momento.midia, indice, momento.id, cartao));
            caixaMidia.appendChild(b);
        });
        janelaMomento.classList.add("aberto");
        marcarMomentoVisto(momento.id, cartao);
        contarVisualizacaoMomento(momento.id);
    }

    function atualizarTextosMomentos() {

        itensMomentos.forEach(aplicarTextoMomento);

    }


    /* =====================================================
       APLICAR IDIOMA
    ====================================================== */

    /* So os textos fixos da pagina (menu, titulos, rodape).
       Separado para poder rodar cedo, antes de buscar os
       dados, e a pagina ja nascer no idioma certo. */
    function aplicarTextosIdioma(idioma) {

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


    function aplicarIdioma(idioma) {

        aplicarTextosIdioma(idioma);

        atualizarProgresso();
        renderizarEtiquetas();
        atualizarTextosMomentos();
        atualizarTextosMusicas();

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

    /* Anti-flash: textos fixos ja no idioma salvo e pagina
       revelada, sem esperar a busca dos dados (data.json).
       O aplicarIdioma completo roda depois, igual. */
    aplicarTextosIdioma(idiomaAtual);

    if (window.revelarPaginaIdioma) window.revelarPaginaIdioma();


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


    /* =====================================================
       GALERIA DE MIDIA (fotos e videos, com swipe)
    ====================================================== */

    let galeriaModal = null;
    let galeriaConteudo = null;
    let galeriaContador = null;
    let galeriaAlertaDownload = null;
    let galeriaBotaoBaixar = null;
    let galeriaSetaAnt = null;
    let galeriaSetaProx = null;
    let galeriaMidia = [];
    let galeriaIndice = 0;

    function criarGaleria() {
        galeriaModal = document.createElement("div");
        galeriaModal.className = "galeria-modal";
        galeriaModal.setAttribute("aria-hidden", "true");

        const caixa = document.createElement("div");
        caixa.className = "galeria-caixa";

        const topo = document.createElement("div");
        topo.className = "galeria-topo";

        const fechar = document.createElement("button");
        fechar.type = "button";
        fechar.className = "galeria-fechar";
        fechar.textContent = "\u2715";
        fechar.setAttribute("aria-label", "Fechar");
        fechar.addEventListener("click", fecharGaleria);

        topo.appendChild(fechar);

        galeriaConteudo = document.createElement("div");
        galeriaConteudo.className = "galeria-conteudo";

        galeriaSetaAnt = document.createElement("button");
        galeriaSetaAnt.type = "button";
        galeriaSetaAnt.className = "galeria-seta galeria-anterior";
        galeriaSetaAnt.textContent = "\u2039";
        galeriaSetaAnt.setAttribute("aria-label", "Anterior");
        galeriaSetaAnt.addEventListener("click", evento => {
            evento.stopPropagation();
            navegarGaleria(-1);
        });

        galeriaSetaProx = document.createElement("button");
        galeriaSetaProx.type = "button";
        galeriaSetaProx.className = "galeria-seta galeria-proximo";
        galeriaSetaProx.textContent = "\u203a";
        galeriaSetaProx.setAttribute("aria-label", "Pr\u00f3ximo");
        galeriaSetaProx.addEventListener("click", evento => {
            evento.stopPropagation();
            navegarGaleria(1);
        });

        galeriaContador = document.createElement("div");
        galeriaContador.className = "galeria-contador";

        galeriaAlertaDownload = document.createElement("div");
        galeriaAlertaDownload.className = "galeria-alerta-download";

        galeriaBotaoBaixar = document.createElement("a");
        galeriaBotaoBaixar.className = "galeria-baixar";
        galeriaBotaoBaixar.style.display = "none";

        const nav = document.createElement("div");
        nav.className = "galeria-nav";
        nav.appendChild(galeriaSetaAnt);
        nav.appendChild(galeriaContador);
        nav.appendChild(galeriaSetaProx);

        caixa.appendChild(topo);
        caixa.appendChild(galeriaConteudo);
        caixa.appendChild(nav);
        caixa.appendChild(galeriaBotaoBaixar);
        caixa.appendChild(galeriaAlertaDownload);
        galeriaModal.appendChild(caixa);

        galeriaModal.addEventListener("click", evento => {
            if (evento.target === galeriaModal) fecharGaleria();
        });

        document.addEventListener("keydown", evento => {
            if (!galeriaModal.classList.contains("aberto")) return;
            if (evento.key === "Escape") fecharGaleria();
            if (evento.key === "ArrowLeft") navegarGaleria(-1);
            if (evento.key === "ArrowRight") navegarGaleria(1);
        });

        /* Arrastar para o lado (fotos). Nos videos, o toque
           fica com o player do Drive; use as setas. */
        let toqueX = null;
        const comecarToque = evento => {
            toqueX = evento.touches[0].clientX;
        };
        const terminarToque = evento => {
            if (toqueX === null) return;
            const dx = evento.changedTouches[0].clientX - toqueX;
            if (Math.abs(dx) > 40) navegarGaleria(dx < 0 ? 1 : -1);
            toqueX = null;
        };
        galeriaConteudo.addEventListener("touchstart", comecarToque, { passive: true });
        galeriaConteudo.addEventListener("touchend", terminarToque, { passive: true });

        document.body.appendChild(galeriaModal);
    }

    function mostrarItemGaleria() {
        galeriaConteudo.innerHTML = "";
        const item = galeriaMidia[galeriaIndice];
        if (!item) return;

        if (item.placeholder) {
            const aviso = document.createElement("div");
            aviso.className = "galeria-placeholder";
            aviso.textContent =
                "Foto enviada em HEIC — será convertida para JPG na publicação.";
            galeriaConteudo.appendChild(aviso);
        } else if (item.tipo === "foto") {
            const img = document.createElement("img");
            img.className = "galeria-foto";
            const local = FOTOS_LOCAIS[item.id];
            img.src = local ||
                ("https://drive.google.com/thumbnail?id=" +
                    item.id + "&sz=w1600");
            img.alt = "";
            galeriaConteudo.appendChild(img);
        } else {
            /* Video: se houver arquivo local, usa o player
               nativo do navegador (toca sem login no Google);
               senao, usa o player do Drive embutido (reproduz
               .mov e .mp4 em qualidade original, sem sair do
               site). Pausa a música do site para não misturar
               os sons. */
            if (typeof window.pausarMusicaSite === "function") {
                window.pausarMusicaSite();
            }

            const videoLocal = VIDEOS_LOCAIS[item.id];
            if (videoLocal) {
                const video = document.createElement("video");
                video.className = "galeria-video";
                video.src = videoLocal;
                video.controls = true;
                video.preload = "metadata";
                video.setAttribute("playsinline", "");
                galeriaConteudo.appendChild(video);
            } else {
                const frame = document.createElement("iframe");
                frame.className = "galeria-video";
                frame.src =
                    "https://drive.google.com/file/d/" +
                    item.id + "/preview";
                frame.setAttribute("allowfullscreen", "");
                frame.setAttribute("allow", "fullscreen");
                galeriaConteudo.appendChild(frame);
            }
        }

        galeriaContador.textContent =
            (galeriaIndice + 1) + " de " + galeriaMidia.length;

        if (galeriaAlertaDownload) {
            const ehVideo = item.tipo !== "foto";
            galeriaAlertaDownload.style.display = ehVideo ? "" : "none";
            if (ehVideo) {
                const t = traducoes[idiomaAtual];
                galeriaAlertaDownload.textContent = t?.alertaDownload || "";
            }
        }

        /* Botao "Baixar": aparece so com video aberto e baixa
           o arquivo com a qualidade original. Video local baixa
           o proprio arquivo do site; video do Drive baixa pelo
           link de download do Drive (arquivo original). */
        if (galeriaBotaoBaixar) {
            if (item.tipo === "video") {
                const t = traducoes[idiomaAtual];
                galeriaBotaoBaixar.style.display = "";
                galeriaBotaoBaixar.textContent =
                    "\u2193 " + (t?.baixar || "Baixar");
                galeriaBotaoBaixar.setAttribute(
                    "aria-label", t?.baixar || "Baixar");
                const videoLocal = VIDEOS_LOCAIS[item.id];
                if (videoLocal) {
                    galeriaBotaoBaixar.href = videoLocal;
                    galeriaBotaoBaixar.setAttribute("download", "");
                    galeriaBotaoBaixar.removeAttribute("target");
                    galeriaBotaoBaixar.removeAttribute("rel");
                } else {
                    galeriaBotaoBaixar.href =
                        "https://drive.google.com/uc?export=download&id=" +
                        item.id;
                    galeriaBotaoBaixar.removeAttribute("download");
                    galeriaBotaoBaixar.setAttribute("target", "_blank");
                    galeriaBotaoBaixar.setAttribute("rel", "noopener");
                }
            } else {
                galeriaBotaoBaixar.style.display = "none";
                galeriaBotaoBaixar.removeAttribute("href");
            }
        }

        const varios = galeriaMidia.length > 1;
        galeriaSetaAnt.style.display = varios ? "" : "none";
        galeriaSetaProx.style.display = varios ? "" : "none";
        galeriaContador.style.display = varios ? "" : "none";
    }

    function navegarGaleria(delta) {
        if (galeriaMidia.length <= 1) return;
        galeriaIndice =
            (galeriaIndice + delta + galeriaMidia.length) %
            galeriaMidia.length;
        mostrarItemGaleria();
    }

    function abrirGaleria(midia, indice, momentoId, cartao) {
        if (!galeriaModal) criarGaleria();
        galeriaMidia = midia;
        galeriaIndice = indice;
        mostrarItemGaleria();
        galeriaModal.classList.add("aberto");
        galeriaModal.setAttribute("aria-hidden", "false");
        if (momentoId) marcarMomentoVisto(momentoId, cartao);
        if (momentoId) contarVisualizacaoMomento(momentoId);
    }

    function fecharGaleria() {
        if (!galeriaModal) return;
        galeriaConteudo.innerHTML = "";
        galeriaModal.classList.remove("aberto");
        galeriaModal.setAttribute("aria-hidden", "true");
    }


    /* =====================================================
       PROGRESSO
    ====================================================== */

    const linhaProgresso =
        document.querySelector("[data-progresso-linha]");

    const textoProgresso =
        document.querySelector("[data-progresso-texto]");


    function atualizarProgresso() {

        const visiveis = MOMENTOS.filter(temConteudoMomento);

        const total = visiveis.length;

        const vistos = visiveis.filter(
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
    /* ---- DADOS EXTERNOS (automação) ----
       Tenta ler data.json (gerado pela automação a partir
       da planilha aprovada). Se carregar, substitui os
       dados fixos acima. Se falhar (ex.: arquivo aberto
       direto, sem servidor), mantém os dados fixos — o
       site continua funcionando com o conteúdo antigo. */
    try {
        const resposta = await fetch("data.json");
        if (resposta.ok) {
            const dados = await resposta.json();
            if (Array.isArray(dados.momentos) && dados.momentos.length) MOMENTOS = dados.momentos;
            if (dados.traducoes_momentos) traducoesMomentos = dados.traducoes_momentos;
            if (dados.musicas_limpas) MUSICAS_LIMPAS = dados.musicas_limpas;
            if (dados.fotos_locais) FOTOS_LOCAIS = Object.assign({}, FOTOS_LOCAIS, dados.fotos_locais);
            if (dados.videos_locais) VIDEOS_LOCAIS = dados.videos_locais;
        }
    } catch (erro) {
        /* Sem data.json: segue com os dados fixos. */
    }

    aplicarIdioma(idiomaAtual);


    /* =====================================================
       RENDER — MOMENTOS
    ====================================================== */

    const listaMomentos =
        document.querySelector("[data-lista-momentos]");


    function marcarMomentoVisto(id, cartao) {

        if (momentosVistos.has(id)) return;

        momentosVistos.add(id);

        salvarVistos(CHAVE_MOMENTOS, momentosVistos);

        if (cartao) cartao.classList.add("visto");

        atualizarProgresso();

    }


    /* ---------- CONTADOR DE VISUALIZAÇÕES (privado) ----------
       Cada vez que alguém abre um momento (clica no cartão,
       abre a galeria de fotos/vídeo ou toca no vídeo), conta
       1 visualização daquele momento no GoatCounter, como
       evento no caminho /memoria/<id>. Conta no máximo 1 vez
       por carregamento da página, para um mesmo momento.
       Nada aparece no site: os números só aparecem no painel
       do GoatCounter, que só a dona do site acessa. */
    const momentosContados = new Set();

    function contarVisualizacaoMomento(id) {

        if (!id || momentosContados.has(id)) return;

        momentosContados.add(id);

        try {

            if (
                window.goatcounter &&
                typeof window.goatcounter.count === "function"
            ) {

                window.goatcounter.count({
                    path: "/memoria/" + id,
                    event: true
                });

            }

        } catch (error) {

            /* Contagem é opcional: nunca quebra o site. */

        }

    }


    MOMENTOS.forEach(momento => {

        if (!temConteudoMomento(momento)) return;

        const cartao = document.createElement("article");

        cartao.className = "momento-cartao";

        if (momentosVistos.has(momento.id)) {
            cartao.classList.add("visto");
        }


        const ponto = document.createElement("span");

        ponto.className = "momento-ponto";

        ponto.setAttribute("aria-hidden", "true");

        cartao.appendChild(ponto);


        /* ---------- NOME (acima da mídia) ---------- */

        const nome = document.createElement("h3");

        nome.className = "momento-nome";

        nome.textContent = momento.nome;

        const pais = document.createElement("span");

        pais.className = "momento-pais";

        pais.textContent = " • " + momento.pais;

        nome.appendChild(pais);

        cartao.appendChild(nome);


        /* ---------- MÍDIA ---------- */

        const midia = document.createElement("div");

        midia.className = "momento-midia";

        const internacional =
            momento.id.indexOf("int-") === 0;

        momento.midia.forEach((item, indiceItem) => {

            const urlArquivo =
                "https://drive.google.com/file/d/" +
                item.id + "/view";

            /* Foto enviada em HEIC (ainda não convertida):
               mostra um espaço marcado, sem quebrar a imagem. */
            if (item.placeholder) {

                const botao = document.createElement("button");

                botao.type = "button";

                botao.className = "momento-foto momento-foto-placeholder";

                const rotulo = document.createElement("span");

                rotulo.className = "momento-foto-placeholder-texto";

                rotulo.textContent =
                    "Foto " + (indiceItem + 1) + " • HEIC — a converter";

                botao.appendChild(rotulo);

                botao.addEventListener("click", evento => {

                    evento.stopPropagation();

                    abrirGaleria(
                        momento.midia, indiceItem, momento.id, cartao
                    );

                });

                midia.appendChild(botao);

                return;

            }

            /* Foto ou video brasileiro: abre a galeria do
               momento (arrastar para o lado troca a midia). */
            if (item.tipo === "foto" || !internacional) {

                const botao = document.createElement("button");

                botao.type = "button";

                botao.className = item.tipo === "foto"
                    ? "momento-foto"
                    : "momento-video";

                if (item.tipo === "foto") {

                    const img = document.createElement("img");

                    img.src = miniaturaLocal(item.id);
                    comFallbackDrive(img, item.id);

                    img.alt = "";

                    img.loading = "lazy";

                    botao.appendChild(img);

                } else {

                    const img = document.createElement("img");

                    img.src = miniaturaLocal(item.id);
                    comFallbackDrive(img, item.id);

                    img.alt = "";

                    img.loading = "lazy";

                    botao.appendChild(img);

                    const icone = document.createElement("span");

                    icone.className = "momento-video-icone";

                    icone.textContent = "\u25b6";

                    botao.appendChild(icone);

                }

                botao.addEventListener("click", evento => {

                    evento.stopPropagation();

                    abrirGaleria(
                        momento.midia, indiceItem, momento.id, cartao
                    );

                });

                midia.appendChild(botao);

                return;

            }

            /* Arquivos internacionais ainda sem
               miniatura confirmada: tile com play. */
            const link = document.createElement("a");

            link.href = urlArquivo;

            link.target = "_blank";

            link.rel = "noopener";

            link.className = "momento-video";

            link.addEventListener("click", evento => {

                evento.stopPropagation();

                marcarMomentoVisto(momento.id, cartao);

                contarVisualizacaoMomento(momento.id);

            });

            const icone = document.createElement("span");

            icone.className = "momento-video-sem-foto";

            icone.textContent = "\u25b6";

            link.appendChild(icone);

            midia.appendChild(link);

        });

        if (!momento.midia || momento.midia.length === 0) {
            cartao.classList.add("sem-midia");
        }
        cartao.appendChild(midia);


        /* ---------- TEXTO ---------- */

        const texto = document.createElement("div");

        texto.className = "momento-texto";


        const descricao = document.createElement("p");

        descricao.className = "momento-descricao";

        texto.appendChild(descricao);


        const botao = document.createElement("button");

        botao.type = "button";

        botao.className = "momento-ver-mais";

        texto.appendChild(botao);


        const itemMomento = {
            momento: momento,
            descricao: descricao,
            botao: botao,
            expandido: false
        };

        botao.addEventListener("click", evento => {

            evento.stopPropagation();

            if (ehComputador()) {
                abrirJanelaMomento(momento, cartao);
                return;
            }

            itemMomento.expandido =
                !itemMomento.expandido;

            aplicarTextoMomento(itemMomento);

        });

        itensMomentos.push(itemMomento);

        aplicarTextoMomento(itemMomento);


        const etiqueta = document.createElement("div");

        etiqueta.className = "momento-etiqueta";

        etiqueta.dataset.etiqueta = momento.id;

        etiqueta.textContent = etiquetaMomento(momento);

        texto.appendChild(etiqueta);


        cartao.appendChild(texto);


        cartao.addEventListener("click", () => {

            if (ehComputador()) {
                abrirJanelaMomento(momento, cartao);
                return;
            }

            marcarMomentoVisto(momento.id, cartao);

            contarVisualizacaoMomento(momento.id);

        });


        listaMomentos.appendChild(cartao);

    });


    atualizarProgresso();


    /* =====================================================
       RENDER — MÚSICAS
    ====================================================== */

    function urlPlataforma(plataforma, musica, youtubeId, appleUrl, spotifyUrl) {

        const busca = encodeURIComponent(musica);

        /* Apple Music abre direto na música quando há link. */
        if (plataforma === "apple") {
            if (appleUrl) return appleUrl;
            return "https://music.apple.com/br/search?term=" + busca;
        }

        /* Spotify abre direto na música quando há link. */
        if (plataforma === "spotify") {
            if (spotifyUrl) return spotifyUrl;
            return "https://open.spotify.com/search/" + busca;
        }

        /* YouTube abre direto no vídeo quando há id. */
        if (youtubeId) {
            return "https://www.youtube.com/watch?v=" + youtubeId;
        }

        return "https://www.youtube.com/results?search_query=" + busca;

    }


    function montarListaMusicas(seletor, tipo, campo) {

        const lista = document.querySelector(seletor);

        if (!lista) return;

        /* Lista completa (ordem original) para paginar. */
        const comMusica = MOMENTOS.filter(momento =>
            (momento[campo] || "").trim() !== ""
        );

        const totalPaginas = Math.max(
            1,
            Math.ceil(comMusica.length / POR_PAGINA_MUSICAS)
        );

        let pagina = paginaMusicas[tipo] || 1;
        pagina = Math.min(Math.max(pagina, 1), totalPaginas);
        paginaMusicas[tipo] = pagina;

        const inicio = (pagina - 1) * POR_PAGINA_MUSICAS;

        const itensPagina = comMusica.slice(
            inicio,
            inicio + POR_PAGINA_MUSICAS
        );

        /* Limpa para reconstruir (troca de idioma refaz as notas). */
        lista.innerHTML = "";

        itensPagina.forEach((momento, indice) => {

            /* Numeração global (não reinicia a cada página). */
            const numero = inicio + indice + 1;

            const musica = (momento[campo] || "").trim();

            const chave = tipo + "-" + momento.id;

            const limpa = MUSICAS_LIMPAS[chave];

            /* Título limpo e compacto; sem ele, usa o texto original. */
            const titulo = limpa ? limpa.titulo : musica;

            const youtubeId = limpa ? limpa.youtube : null;
            
            const appleUrl = limpa ? (limpa.apple || null) : null;
            
            const spotifyUrl = limpa ? (limpa.spotify || null) : null;

            const item = document.createElement("li");

            item.className = "musica-item";


            const num = document.createElement("span");

            num.className = "musica-numero";

            num.textContent =
                String(numero).padStart(2, "0");

            item.appendChild(num);


            const nome = document.createElement("span");

            nome.className = "musica-nome";

            nome.textContent = titulo;

            item.appendChild(nome);


            let notaEl = null;

            /* Nota da fã, no idioma selecionado. */
            if (limpa && limpa.nota) {
                const textoNota =
                    limpa.nota[idiomaAtual] ||
                    limpa.nota.en ||
                    limpa.nota.pt ||
                    "";

                if (textoNota) {
                    const nota = document.createElement("span");
                    nota.className = "musica-nota";
                    nota.textContent = textoNota;
                    item.appendChild(nota);
                    notaEl = nota;
                }
            }

            /* Sem música específica: só a mensagem da fã,
               sem links de plataforma. */
            if (!(limpa && limpa.semMusica)) {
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
                        urlPlataforma(plataforma, titulo, youtubeId, appleUrl, spotifyUrl);

                    link.target = "_blank";

                    link.rel = "noopener";

                    link.textContent = rotulo;

                    plataformas.appendChild(link);

                });

                item.appendChild(plataformas);
            }


            const quem = document.createElement("span");

            quem.className = "musica-quem";

            quem.textContent = momento.nome;

            item.appendChild(quem);


            lista.appendChild(item);

            /* Prévia de 1 linha: se a nota foi cortada,
               "ver mais" expande ali mesmo (sem pop-up). */
            if (notaEl && notaEl.scrollHeight > notaEl.clientHeight + 2) {
                const rotulos = {
                    pt: ["ver mais", "ver menos"],
                    en: ["see more", "see less"],
                    ko: ["더 보기", "접기"]
                };
                const rotulo = rotulos[idiomaAtual] || rotulos.pt;
                const botao = document.createElement("button");
                botao.type = "button";
                botao.className = "musica-nota-ver-mais";
                botao.textContent = rotulo[0];
                botao.addEventListener("click", () => {
                    const aberta = notaEl.classList.toggle("expandida");
                    botao.textContent = aberta ? rotulo[1] : rotulo[0];
                });
                notaEl.after(botao);
            }

        });

        atualizarPaginacaoMusicas(tipo, pagina, totalPaginas);

    }


    function atualizarPaginacaoMusicas(tipo, pagina, totalPaginas) {

        const rodape = document.querySelector(
            '[data-paginacao="' + tipo + '"]'
        );

        if (!rodape) return;

        rodape.innerHTML = "";

        if (totalPaginas <= 1) return;

        const anterior = document.createElement("button");

        anterior.type = "button";

        anterior.className = "musica-paginacao-botao";

        anterior.textContent = t("musicaAnterior");

        anterior.disabled = pagina <= 1;

        anterior.addEventListener("click", () => {
            paginaMusicas[tipo] = pagina - 1;
            atualizarTextosMusicas();
        });

        rodape.appendChild(anterior);


        const indicador = document.createElement("span");

        indicador.className = "musica-paginacao-indicador";

        indicador.textContent = pagina + " / " + totalPaginas;

        rodape.appendChild(indicador);


        const proxima = document.createElement("button");

        proxima.type = "button";

        proxima.className = "musica-paginacao-botao";

        proxima.textContent = t("musicaProxima");

        proxima.disabled = pagina >= totalPaginas;

        proxima.addEventListener("click", () => {
            paginaMusicas[tipo] = pagina + 1;
            atualizarTextosMusicas();
        });

        rodape.appendChild(proxima);

    }


    /* Reconstrói as duas listas (notas seguem o idioma). */
    function atualizarTextosMusicas() {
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
