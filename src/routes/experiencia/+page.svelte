<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import { Breadcrumb, Button, SEO, Section, Foto, At } from "$lib";
    import {
        buildWhatsAppUrl,
        whatsappMessages,
        schemaIds,
        siteProfile,
    } from "$lib/data/siteProfile";
    import { experienceNavItems, themeItems } from "$lib/data/siteNavigation";

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/experiencia/#webpage",
                url: "https://psicologobernardo.com.br/experiencia/",
                name: "Como posso ajudar | Psicólogo em Vitória ES",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": schemaIds.organization,
                },
            },
            {
                "@type": "ItemList",
                "@id": "https://psicologobernardo.com.br/experiencia/#list",
                itemListElement: experienceNavItems.map((item, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: item.name,
                    url: `${siteProfile.siteUrl}${item.href}`,
                })),
            },
        ],
    };
</script>

<SEO
    title="Como Posso Ajudar | Psicólogo Bernardo Carielo em Vitória ES"
    description="Veja em quais contextos a psicoterapia pode ajudar: ansiedade, depressão, burnout, autoestima e relacionamentos. Atendimento presencial em Vitória e online."
    canonical="https://psicologobernardo.com.br/experiencia/"
    {jsonLd}
/>

<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Como posso ajudar" }]} />

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1>Como posso <b>ajudar</b></h1>
            <p>
                Alguns temas chegam com frequência ao consultório. Veja se algum deles se aproxima do que você vive. Não é preciso se encaixar em nenhum para começar.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.default)}
                    variant="primary"
                >
                    Conversar pelo WhatsApp
                </Button>
                <Button href="/servicos/psicoterapia-individual/" variant="outline">
                    Ver psicoterapia individual
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="visao"
            larguras={[780, 1200, 2000]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="A poltrona do psicólogo, vista de onde o cliente se senta"
            width={2000}
            height={1500}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <div class="conversa">
        <p class="lead-paragraph">
            Nem sempre a primeira busca de quem precisa de terapia é pelo nome do serviço. Muitas
            vezes a procura começa pela experiência concreta: ansiedade, cansaço extremo,
            dificuldade nos relacionamentos, tristeza que não passa ou um incômodo persistente consigo
            mesmo. Organizei este espaço para ajudar você a encontrar o caminho de cuidado mais
            próximo do que está sentindo agora.
        </p>
    </div>
</Section>

<Section variant="white">
    <div class="duas">
        <div class="section-header">
        <h2>Demandas mais <b>frequentes</b></h2>
        <p>
            Atendo todas elas em
            <a href="/servicos/psicoterapia-individual/">psicoterapia individual</a>, em Jardim da Penha
            ou online, inclusive quando o assunto é um relacionamento. Se vocês quiserem vir juntos,
            existe a <a href="/servicos/terapia-de-casal/">terapia de casal</a>.
        </p>
    </div>
        <ul class="linhas">
        {#each themeItems as item}
            <li>
                <a href={item.href} class="linhas__link">
                    <h3><At texto={item.name} /></h3>
                    <p>{item.description}</p>
                </a>
            </li>
        {/each}
        </ul>
    </div>
</Section>

<Section variant="beige">
    <div class="related-links duas">
        <h3>Como usar esta área sem se perder</h3>
        <ul>
            <li>
                <a href="/experiencia/ansiedade/"
                    >Se a principal sensação é urgência, aceleração ou preocupação constante</a
                >
            </li>
            <li>
                <a href="/experiencia/relacionamento/"
                    >Se o sofrimento aparece sobretudo nas relações, nos términos ou nos conflitos</a
                >
            </li>
            <li>
                <a href="/servicos/psicoterapia-individual/"
                    >Se você já sabe que quer começar a psicoterapia sem precisar passar por uma página temática</a
                >
            </li>
        </ul>
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2>Você não precisa chegar <b>com tudo <span class="sub">organizado</span></b></h2>
        <p>
            Basta me escrever. Combinamos o horário e conversamos com calma no nosso encontro.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.default)}
            variant="secondary"
        >
            Falar no WhatsApp
        </Button>
    </div>
</Section>
