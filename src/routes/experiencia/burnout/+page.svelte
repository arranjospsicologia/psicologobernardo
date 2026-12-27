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

    const pageUrl = `${siteProfile.siteUrl}/experiencia/burnout/`;
    const pageTitle = "Psicólogo para burnout em Vitória";
    const pageDescription =
        "Psicoterapia para quem vive o esgotamento no trabalho, em Jardim da Penha, Vitória, em frente à UFES, e online. Um tempo na semana em que você não precisa render.";

    const faqItems = [
        {
            question: "Como sei se é burnout ou cansaço?",
            answer: "Ninguém deve fazer essa avaliação por uma página. Se o cansaço não passa com descanso, vale conversar comigo e procurar também um médico.",
        },
        {
            question: "Preciso me afastar do trabalho?",
            answer: "Quem avalia o afastamento é o médico. Na terapia, podemos conversar sobre o que essa possibilidade significa para você.",
        },
        {
            question: "Quanto tempo leva?",
            answer: "Depende de você e do que está vivendo. Não trabalho com um número fechado de sessões.",
        },
        {
            question: "Não tenho tempo nem para a terapia. E agora?",
            answer: "Atendo de segunda a sexta, das 13h30 às 21h, no consultório ou online. Me escreva e vemos se algum horário cabe na sua semana.",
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
                    url: `${siteProfile.siteUrl}/images/experiencia/burnout-350.avif`,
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
    title="Psicólogo para burnout em Vitória ES | Bernardo Carielo"
    description={pageDescription}
    canonical={pageUrl}
    {jsonLd}
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Experiência", href: "/experiencia/" },
        { name: "Burnout" },
    ]}
/>

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1>Psicólogo para <b>burnout</b> em Vitória</h1>
            <p>
                Quando o trabalho ocupa até o descanso, parar pode dar culpa. A terapia é um tempo na semana em que você não precisa render.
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
            nome="burnout"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Poltrona vazia do consultório, com almofada de crochê"
            width={1800}
            height={1492}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <article class="conversa">
        <h2>Quando o trabalho não termina no fim do dia</h2>
        <p>
            Todo trabalho cansa. Fica mais difícil quando o fim de semana não descansa, ou quando o domingo à noite já traz a segunda-feira.
        </p>
        <p>
            Para algumas pessoas, é a irritação com quem não tem nada a ver com isso. Para outras, é fazer tudo no automático e não se importar mais com um trabalho de que gostavam. E há quem só pare quando o corpo adoece.
        </p>
        <p>
            A Organização Mundial da Saúde descreve o burnout como um fenômeno ligado ao trabalho. Ele não é um defeito seu. Às vezes, o que precisa mudar está no trabalho, e não em você.
        </p>

        <h2>O que fazemos na terapia</h2>
        <p>
            Não vou ensinar você a aguentar mais. Podemos olhar para o que esse trabalho tem pedido, o que você tem deixado de lado e o que ainda faz sentido.
        </p>
        <p>
            Trabalho com a <strong>Abordagem Centrada na Pessoa</strong>, de Carl Rogers. Eu não digo se você deve ficar, sair ou mudar de profissão. Acompanho você enquanto entende o que quer fazer.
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
        <h2>Perguntas frequentes sobre <b>terapia e burnout</b></h2>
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
            <li><a href="/experiencia/depressao/">Depressão e tristeza que não passa</a></li>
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
