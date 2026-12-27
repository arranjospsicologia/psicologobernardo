<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        TrustPanel,
        buildWhatsAppUrl,
        whatsappMessages,
        schemaIds,
        siteProfile,
        Faq,
        Foto,
    } from "$lib";

    const pageUrl = `${siteProfile.siteUrl}/experiencia/depressao/`;
    const pageTitle = "Psicólogo para depressão em Vitória";
    const pageDescription =
        "Psicoterapia para quem vive uma depressão ou uma tristeza que não passa, em Jardim da Penha, Vitória, em frente à UFES, e online. Você pode vir do jeito que estiver.";

    const faqItems = [
        {
            question: "A terapia ajuda na depressão?",
            answer: "Pode ajudar, sim. Não é igual para todo mundo, e não é possível dizer que todo mundo reage da mesma maneira. Ao longo das sessões, vamos percebendo juntos se está fazendo sentido para você.",
        },
        {
            question: "Como sei se é depressão ou tristeza?",
            answer: "Você não precisa saber para começar. Quando um diagnóstico puder ajudar, conversamos sobre isso e sobre procurar um médico.",
        },
        {
            question: "A terapia substitui o remédio?",
            answer: "São cuidados diferentes, e podem andar juntos. Quem avalia a necessidade de remédio é o médico, geralmente psiquiatra. Se você já toma algum, não pare por conta própria: converse com quem receitou.",
        },
        {
            question: "E se eu não conseguir falar?",
            answer: "Tudo bem. Você não precisa preparar nada nem contar tudo de uma vez.",
        },
        {
            question: "Dá para fazer online?",
            answer: "Sim. O atendimento online é regulamentado pelo Conselho Federal de Psicologia. Você só precisa de uma boa conexão e de um lugar onde possa falar com privacidade.",
        },
    ];

    const jsonLd = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: pageTitle,
                inLanguage: "pt-BR",
                isPartOf: { "@id": schemaIds.website },
                mainEntity: { "@id": `${pageUrl}#article` },
            },
            {
                "@type": "Article",
                "@id": `${pageUrl}#article`,
                headline: pageTitle,
                name: pageTitle,
                datePublished: "2025-12-16",
                dateModified: "2026-12-27",
                description: pageDescription,
                author: { "@id": schemaIds.person },
                publisher: { "@id": schemaIds.organization },
                image: {
                    "@type": "ImageObject",
                    url: `${siteProfile.siteUrl}/images/experiencia/depressao-350.avif`,
                    width: 350,
                    height: 350,
                },
                inLanguage: "pt-BR",
                mentions: {
                    "@type": "Service",
                    "@id": schemaIds.serviceIndividual,
                    name: "Psicoterapia Individual",
                },
            },
            {
                "@type": "FAQPage",
                "@id": `${pageUrl}#faq`,
                mainEntity: faqItems.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: { "@type": "Answer", text: item.answer },
                })),
            },
        ],
    });
</script>

<SEO
    title="Psicólogo para depressão em Vitória ES | Bernardo Carielo"
    description={pageDescription}
    canonical={pageUrl}
    {jsonLd}
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Experiência", href: "/experiencia/" },
        { name: "Depressão" },
    ]}
/>

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1>Psicólogo para <b>depressão</b> em Vitória</h1>
            <p>
                Quando levantar da cama pesa e o que você gostava perdeu a graça, falar também pode ser difícil. Aqui você pode vir do jeito que estiver.
            </p>
            <div class="botoes">
                <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="primary">
                    Falar pelo WhatsApp
                </Button>
                <Button href="/agendar/" variant="outline">Ver horários disponíveis</Button>
            </div>
            <p class="nota">
                Consultório em Jardim da Penha, em frente à UFES. Segunda a sexta, das 13h30 às 21h.
                Também online.
            </p>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="depressao"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Luz da janela atravessando a cortina do consultório, com uma planta na parede"
            width={1800}
            height={1500}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <article class="conversa">
        <h2>Quando a tristeza não passa</h2>
        <p>
            Ficar triste faz parte da vida. Uma perda, uma decepção ou uma mudança podem doer por bastante tempo. É diferente quando os dias vão ficando iguais e você não lembra bem quando começou.
        </p>
        <p>
            Para algumas pessoas, é um cansaço que o sono não resolve. Para outras, é não sentir quase nada. E há quem siga trabalhando e respondendo que está tudo bem, enquanto se afasta de todo mundo.
        </p>
        <p>
            Se isso já dura semanas, vale procurar também um médico. Um cuidado não impede o outro.
        </p>
        <div class="aviso">
            <p>
                Se você está pensando em morrer ou em se machucar, ligue agora para o
                <strong>CVV, <a href="tel:188">188</a></strong>, gratuito e 24 horas. Em emergência,
                ligue para o <strong>SAMU, <a href="tel:192">192</a></strong>.
            </p>
        </div>

        <h2>O que fazemos na terapia</h2>
        <p>
            Não vou pedir que você se anime nem que veja o lado bom. A terapia é justamente o espaço para viver isso do seu lugar. Se faltar palavra, o silêncio também cabe.
        </p>
        <p>
            Trabalho com a <strong>Abordagem Centrada na Pessoa</strong>, de Carl Rogers. Na prática, não chego com um plano pronto para você. Escuto, digo o que percebo e acompanho o seu ritmo.
        </p>

        <h2>Como começamos</h2>
        <p>
            Você me escreve, combinamos um horário e nos encontramos por {siteProfile.sessionMinutes.individual}
            minutos. No fim, vemos juntos se faz sentido continuar. As sessões costumam ser
            semanais, no consultório ou online. Se quiser saber mais, veja
            <a href="/servicos/psicoterapia-individual/">como funciona a psicoterapia individual</a>.
        </p>
    </article>
</Section>

<Section variant="beige">
    <TrustPanel title="O que vale saber antes de marcar" intro="Local, horário, formato e nota fiscal." />
</Section>

<Section variant="white" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Perguntas frequentes sobre <b>terapia e depressão</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<Section variant="white">
    <div class="related-links duas">
        <h3>Veja também</h3>
        <ul>
            <li><a href="/servicos/psicoterapia-individual/">Psicoterapia individual</a></li>
            <li><a href="/servicos/terapia-online/">Terapia online</a></li>
            <li><a href="/experiencia/ansiedade/">Ansiedade e preocupação</a></li>
            <li><a href="/experiencia/burnout/">Burnout e esgotamento no trabalho</a></li>
            <li><a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Consultório em Jardim da Penha</a></li>
        </ul>
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2 class="curto">Basta <b class="sub">me escrever</b></h2>
        <p>Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="secondary">
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>
