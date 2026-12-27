<script lang="ts">
    import { entityNodes, vitoriaCity } from "$lib/seo/entities";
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
            question: "Os dois precisam querer?",
            answer: "É necessário que os dois estejam em acordo sobre a terapia. Um pode chegar com mais dúvidas do que o outro, e essas dúvidas também cabem na conversa.",
        },
        {
            question: "A terapia de casal serve para evitar a separação?",
            answer: "Ela serve para vocês conversarem. O que vão fazer com a relação é uma decisão de vocês.",
        },
        {
            question: "Você vai dizer quem está certo?",
            answer: "Não. Se eu perceber algo, digo com franqueza aos dois.",
        },
        {
            question: "Dá para fazer online?",
            answer: "Sim, por Google Meet ou Zoom. Funciona também para casais que moram em cidades diferentes ou fora do Brasil.",
        },
    ];

    const serviceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/terapia-de-casal/#webpage",
                url: "https://psicologobernardo.com.br/servicos/terapia-de-casal/",
                name: "Terapia de casal em Vitória ES",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": schemaIds.serviceCouple,
                },
            },
            {
                "@type": "Service",
                "@id": schemaIds.serviceCouple,
                serviceType: "Terapia de Casal",
                name: "Terapia de casal em Vitória",
                description:
                    "Terapia de casal no consultório em Jardim da Penha, Vitória ES, e online, para os dois conversarem sobre o que está difícil na relação.",
                provider: {
                    "@id": schemaIds.organization,
                },
                areaServed: [
                    vitoriaCity,
                    {
                        "@type": "Country",
                        name: "Brasil",
                    },
                ],
            },
            {
                "@type": "FAQPage",
                "@id": "https://psicologobernardo.com.br/servicos/terapia-de-casal/#faq",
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
    title="Terapia de casal em Vitória ES | Psicólogo de casal"
    description="Terapia de casal com o psicólogo Bernardo Carielo em Jardim da Penha, Vitória ES, e online. Para os dois conversarem sobre o que está difícil na relação."
    canonical="https://psicologobernardo.com.br/servicos/terapia-de-casal/"
    jsonLd={serviceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Terapia de Casal" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Terapia de Casal</b> em Vitória</h1>
            <p>
                Sou psicólogo e atendo casais em Jardim da Penha, em frente à UFES, e online. Um lugar para vocês conversarem sobre o que está difícil, no ritmo de cada um.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.couple)}
                    variant="primary"
                >
                    Conversar pelo WhatsApp
                </Button>
                <Button href="/psicologo-vitoria-es/psicologo-jardim-da-penha/" variant="outline">
                    Conhecer o consultório
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto topo__foto--base">
        <Foto
            nome="casal"
            larguras={[780, 1200]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Sala de atendimento do consultório em Jardim da Penha, com sofá de dois lugares, plantas na parede e cortina de macramê"
            width={1200}
            height={1200}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <article class="conversa">
        <h2>Quando a conversa em casa não anda</h2>
        <p>
            Às vezes é a mesma briga, com um motivo diferente a cada semana. Às vezes é o silêncio: os
            dois resolvem a casa, os filhos e as contas, e quase não falam mais de si.
        </p>
        <p>
            Também recebo casais que passaram por uma quebra de confiança, que se afastaram na
            intimidade ou que precisam tomar uma decisão grande e não conseguem fazer isso juntos.
        </p>

        <h2>O que fazemos na terapia</h2>
        <p>
            Eu não digo quem está certo. Escuto os dois e ajudo cada um a dizer o que sente e a ouvir o
            que o outro está dizendo.
        </p>
        <p>
            Trabalho com a <strong>Abordagem Centrada na Pessoa</strong>, de Carl Rogers. Para mim, as
            duas pessoas têm razões para sentir o que sentem, mesmo quando não concordam.
        </p>
        <p>
            Também não tenho como prometer que vocês vão continuar juntos. Alguns casais encontram outro
            jeito de estar na relação. Outros entendem que é hora de terminar. A terapia permanece sendo
            o espaço para conversar com cuidado e chegar a uma decisão.
        </p>

        <h2>Como começamos</h2>
        <p>
            Vocês me escrevem, combinamos um horário e nos encontramos os três por cerca de
            {siteProfile.sessionMinutes.couple} minutos. É necessário que os dois estejam em acordo sobre
            a terapia. No fim, vemos juntos se faz sentido continuar.
        </p>
        <p>
            As sessões costumam ser semanais, mas também podemos combinar outra frequência juntos. Podem
            ser no <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">consultório</a> ou
            <a href="/servicos/terapia-online/">online</a>, inclusive quando cada um está em uma cidade.
        </p>

        <h2>Quando só um quer vir</h2>
        <p>
            Você pode começar pela <a href="/servicos/psicoterapia-individual/">psicoterapia individual</a> e falar do que tem vivido na relação. Escrevi sobre isso em
            <a href="/psicoterapia/quando-so-um-do-casal-quer-terapia/">Quando só um do casal quer fazer terapia de casal</a>.
        </p>
    </article>
</Section>

<Section variant="beige">
    <TrustPanel
        title="O que vale saber antes de marcar"
        intro="Local, horário, formato e nota fiscal."
        primaryHref={buildWhatsAppUrl(whatsappMessages.couple)}
        primaryLabel="Falar pelo WhatsApp"
        secondaryHref="/agendar/"
        secondaryLabel="Ver horários disponíveis"
        sessionLabel={`Sessões de ${siteProfile.sessionMinutes.couple} minutos para encontros de casal`}
    />
</Section>

<Section variant="white" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Perguntas frequentes sobre <b>terapia de casal</b></h2>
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
            <li><a href="/experiencia/relacionamento/">Dificuldades nos relacionamentos</a></li>
            <li><a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Consultório em Jardim da Penha</a></li>
            <li><a href="/">Psicólogo em Vitória ES</a></li>
        </ul>
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2 class="curto">Basta <b class="sub">me escreverem</b></h2>
        <p>Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button href={buildWhatsAppUrl(whatsappMessages.couple)} variant="secondary">
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>
