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

    const faqItems = [
        {
            question: "A terapia online é diferente da presencial?",
            answer: "O formato muda, e o cuidado é o mesmo. Algumas pessoas ficam mais à vontade por vídeo, outras no consultório.",
        },
        {
            question: "E se a internet cair?",
            answer: "Tentamos de novo. Se não der, combinamos por mensagem como continuar.",
        },
        {
            question: "Atende brasileiros no exterior?",
            answer: "Sim, em português, de segunda a sexta, das 13h30 às 21h no horário de Brasília. O pagamento é por transferência.",
        },
        {
            question: "Atende casais online?",
            answer: "Sim. Cada um pode estar em um lugar, desde que os dois estejam em acordo sobre a terapia.",
        },
    ];

    const serviceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/terapia-online/#webpage",
                url: "https://psicologobernardo.com.br/servicos/terapia-online/",
                name: "Terapia Online com Psicólogo em Vitória ES",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": schemaIds.serviceOnline,
                },
            },
            {
                "@type": "Service",
                "@id": schemaIds.serviceOnline,
                serviceType: "Psicoterapia Online",
                name: "Terapia Online",
                description:
                    "Psicoterapia por videochamada, em português, para quem mora no Brasil ou no exterior.",
                provider: {
                    "@id": schemaIds.organization,
                },
                areaServed: [
                    {
                        "@type": "Country",
                        name: "Brasil",
                    },
                ],
                availableChannel: {
                    "@type": "ServiceChannel",
                    serviceUrl: "https://psicologobernardo.com.br/agendar/",
                    serviceLocation: {
                        "@type": "Place",
                        name: "Consultório Virtual",
                    },
                },
            },
            {
                "@type": "FAQPage",
                "@id": "https://psicologobernardo.com.br/servicos/terapia-online/#faq",
                mainEntity: faqItems.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: item.answer,
                    },
                })),
            },
        ],
    });
</script>

<SEO
    title="Terapia Online | Atendimento para todo o Brasil e Exterior"
    description="Terapia por videochamada com o psicólogo Bernardo Carielo, para quem mora longe de Vitória, viaja muito, vive fora do Brasil ou prefere fazer terapia de casa."
    canonical="https://psicologobernardo.com.br/servicos/terapia-online/"
    jsonLd={serviceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Terapia Online" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Terapia online</b> para todo o Brasil e exterior</h1>
            <p>
                Atendo por videochamada quem mora longe de Vitória, quem viaja muito e quem prefere fazer
                terapia de casa.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.online)}
                    variant="primary"
                >
                    Falar no WhatsApp
                </Button>
                <Button href="/servicos/psicoterapia-individual/" variant="outline">
                    Ver terapia individual
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto topo__foto--rosto">
        <Foto
            nome="hero-m"
            larguras={[780, 1170, 1560]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Bernardo Carielo, psicólogo que atende por videochamada"
            width={1560}
            height={1418}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <article class="conversa">
        <h2>Como funciona</h2>
        <p>
            No horário combinado, nos encontramos pelo Google Meet ou pelo Zoom. A sessão
            <a href="/servicos/psicoterapia-individual/">individual</a> dura cerca de
            {siteProfile.sessionMinutes.individual} minutos, e a
            <a href="/servicos/terapia-de-casal/">de casal</a>, cerca de
            {siteProfile.sessionMinutes.couple}. As sessões costumam ser semanais, mas também podemos
            combinar outra frequência juntos.
        </p>
        <p>
            O que muda é o meio. Eu escuto do mesmo jeito, e você traz o que estiver vivo para você
            naquele dia. Não gravo as sessões.
        </p>

        <h2>Dá para criar vínculo por vídeo?</h2>
        <p>
            Sim. Para algumas pessoas, estar em casa até facilita. Outras sentem falta do cara a cara e
            preferem o consultório. Se você está em Vitória, pode experimentar um formato e mudar depois.
        </p>

        <h2>O que você precisa</h2>
        <ul>
            <li>Um celular ou computador com câmera e internet estável</li>
            <li>Um lugar onde você sinta que tem privacidade para os assuntos que quer trazer</li>
            <li>Fones de ouvido, se puder. Eles ajudam na privacidade</li>
        </ul>

        <h2>Se você mora fora do Brasil</h2>
        <p>
            Morar em outro país mexe com muita coisa: a saudade, a língua, a sensação de não ser bem de
            lugar nenhum. Aqui a conversa é em português, com alguém que conhece o lugar de onde você veio.
        </p>
        <p>
            Atendo de segunda a sexta, das 13h30 às 21h, no horário de Brasília. O pagamento é por
            transferência.
        </p>

        <h2>Sigilo e regras</h2>
        <p>
            O sigilo é o mesmo do consultório. O atendimento online é regulamentado pelo Conselho Federal
            de Psicologia, na Resolução 9/2024.
        </p>
    </article>
</Section>

<Section variant="beige">
    <TrustPanel
        title="O que vale saber antes de marcar"
        intro="Local, horário, formato e nota fiscal."
        primaryHref={buildWhatsAppUrl(whatsappMessages.online)}
        primaryLabel="Falar pelo WhatsApp"
        secondaryHref="/agendar/"
        secondaryLabel="Ver horários disponíveis"
    />
</Section>

<Section variant="white" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Perguntas frequentes sobre <b>terapia online</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<Section variant="white">
    <div class="related-links duas">
        <h3>Veja também</h3>
        <ul>
            <li><a href="/servicos/psicoterapia-individual/">Psicoterapia individual</a></li>
            <li><a href="/servicos/terapia-de-casal/">Terapia de casal</a></li>
            <li><a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Consultório em Jardim da Penha</a></li>
            <li><a href="/sobre/">Conheça a Abordagem Centrada na Pessoa</a></li>
        </ul>
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2 class="curto">Quando quiser começar, <b class="sub">basta me escrever</b></h2>
        <p>Combinamos o horário, considerando o seu fuso se você estiver fora do Brasil.</p>
        <Button href={buildWhatsAppUrl(whatsappMessages.online)} variant="secondary">
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>
