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

    const pageUrl = `${siteProfile.siteUrl}/experiencia/autoestima/`;
    const pageTitle = "Psicólogo para autoestima em Vitória";
    const pageDescription =
        "Psicoterapia para quem se cobra demais e duvida de si, em Jardim da Penha, Vitória, em frente à UFES, e online. Aqui você não precisa provar nada.";

    const faqItems = [
        {
            question: "A terapia melhora a autoestima?",
            answer: "Pode ajudar você a se olhar de outro jeito. Eu não tenho como prometer um resultado, nem dizer que você vai gostar de tudo em si. A experiência na clínica, documentalmente, mostra um potencial de melhora da autoestima.",
        },
        {
            question: "Quanto tempo leva?",
            answer: "Depende de você e do que está vivendo. De tempos em tempos, conversamos sobre como está sendo.",
        },
        {
            question: "Autoestima é motivo para fazer terapia?",
            answer: "É. Você não precisa de um diagnóstico nem de um problema maior para começar.",
        },
        {
            question: "Aceitar quem eu sou é me acomodar?",
            answer: "Não. Na minha abordagem, a mudança começa quando você pode se olhar sem se condenar.",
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
                    url: `${siteProfile.siteUrl}/images/experiencia/autoestima-350.avif`,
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
    title="Psicólogo para autoestima em Vitória ES | Bernardo Carielo"
    description={pageDescription}
    canonical={pageUrl}
    {jsonLd}
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Experiência", href: "/experiencia/" },
        { name: "Autoestima" },
    ]}
/>

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1>Psicólogo para <b>autoestima</b> em Vitória</h1>
            <p>
                Se nada do que você faz parece bastante, a cobrança acaba indo com você para todo lugar. Aqui você não precisa provar nada.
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
            nome="autoestima"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Prateleiras do consultório com esculturas, um quadro e vasos"
            width={1800}
            height={1497}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <article class="conversa">
        <h2>Quando a cobrança vem de dentro</h2>
        <p>
            Duvidar de si de vez em quando é comum. Pesa mais quando você recebe um elogio e já procura o erro, ou quando pede desculpa por ocupar espaço.
        </p>
        <p>
            Para algumas pessoas, é a comparação com os outros. Para outras, é dizer sim querendo dizer não, com medo de perder alguém. E há quem pareça muito seguro para todo mundo e se sinta uma fraude.
        </p>

        <h2>O que fazemos na terapia</h2>
        <p>
            Não trabalho com frases para repetir no espelho nem com exercícios para gostar de si. Procuro conhecer você como você é, inclusive nas partes de que você não gosta. E na medida em que vamos olhando pra essas partes, montamos um todo que eu espero que você seja capaz de enxergar com compaixão e apreço.
        </p>
        <p>
            Trabalho com a <strong>Abordagem Centrada na Pessoa</strong>, de Carl Rogers. Nela, a consideração que a pessoa tem por si nasce também da consideração que recebe de alguém. Por isso, a relação entre nós dois importa tanto.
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
        <h2>Perguntas frequentes sobre <b>terapia e autoestima</b></h2>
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
