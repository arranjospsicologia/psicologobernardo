<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import { Section, Button, Breadcrumb, SEO, TrustPanel, Foto } from "$lib";
    import {
        buildWhatsAppUrl,
        whatsappMessages,
        getFullStreetAddress,
        schemaIds,
        siteProfile,
    } from "$lib/data/siteProfile";

    const contactSchema = {
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "ContactPage",
                "@id": "https://psicologobernardo.com.br/contato/#webpage",
                url: "https://psicologobernardo.com.br/contato/",
                name: "Contato - Psicólogo Bernardo Carielo",
                description:
                    "Entre em contato para agendar sua consulta. Atendimento presencial em Vitória e online.",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                mainEntity: {
                    "@id": schemaIds.organization,
                },
            },
        ],
    };

    const firstMessageSteps = [
        {
            title: "Você me escreve",
            description:
                "Uma mensagem dizendo que quer marcar já basta. A sua história fica para o nosso encontro.",
        },
        {
            title: "Combinamos horário e formato",
            description:
                "Presencial em Jardim da Penha ou online, de acordo com a sua rotina.",
        },
        {
            title: "Fazemos a primeira sessão",
            description:
                "Conversamos com calma e, no fim, vemos juntos se faz sentido continuar.",
        },
    ];
</script>

<SEO
    title="Contato – Psicólogo Bernardo Carielo | Vitória ES e Online"
    description="Entre em contato com Bernardo Carielo, psicólogo em Vitória ES. Atendimento presencial em Jardim da Penha e online para todo o Brasil. WhatsApp {siteProfile.phoneDisplay}."
    canonical="https://psicologobernardo.com.br/contato/"
    jsonLd={contactSchema}
/>

<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Contato" }]} />

<!-- Page Hero - Contato -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <p class="rotulo">Fale comigo</p>
            <h1><b>Contato</b></h1>
            <p>
                Oi! Que bom que você está considerando falar comigo.
                Se fizer sentido, me manda uma mensagem — posso te responder
                com calma, entender o que você está buscando e dizer como
                posso ajudar
                (ou encaminhar, quando for o melhor caminho).
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.default)}
                    variant="primary"
                >
                    Falar no WhatsApp
                </Button>
                <Button href="/agendar/" variant="outline">
                    Ver horários disponíveis
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto topo__foto--rosto">
        <Foto
            nome="bernardo"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Bernardo Carielo sentado no consultório"
            width={1800}
            height={2064}
            prioridade
        />
    </div>
</section>

<!-- Trust Panel -->
<Section variant="white">
    <TrustPanel
        title="O que vale saber antes de escrever"
        intro="Pelo WhatsApp combinamos horário e formato, presencial ou online."
        primaryHref={buildWhatsAppUrl(whatsappMessages.default)}
        primaryLabel="Começar pelo WhatsApp"
        secondaryHref="/psicologo-vitoria-es/psicologo-jardim-da-penha/"
        secondaryLabel="Ver localização"
    />
</Section>

<!-- Formas de Contato -->
<Section variant="white" id="formas-contato">
    <div class="colunas">
        <!-- WhatsApp -->
        <article>
            <h2>WhatsApp (preferencial)</h2>
            <p>
                O caminho mais direto e organizado. Ideal para tirar dúvidas rápidas ou alinhar os primeiros passos.
            </p>
            <Button
                href={buildWhatsAppUrl(whatsappMessages.default)}
                variant="primary"
            >
                {siteProfile.phoneDisplay}
            </Button>
        </article>

        <!-- Agenda -->
        <article>
            <h2>Agenda</h2>
            <p>
                Se você já deseja ver horários disponíveis, pode acessar a agenda diretamente via Doctoralia.
            </p>
            <Button href="/agendar/" variant="outline">Ver horários disponíveis</Button>
        </article>

        <!-- Email -->
        <article>
            <h2>Email institucional</h2>
            <p>Para contatos de parcerias, eventos ou quando preferir uma escrita mais formal e detalhada.</p>
            <a href={`mailto:${siteProfile.officialEmail}`} class="lk">
                {siteProfile.officialEmail}
            </a>
        </article>
    </div>

    <p class="importante">
        <strong>Importante:</strong> Por sigilo e organização, não retorno ligações
        de números desconhecidos — respondo a todas as mensagens com cuidado.
    </p>
</Section>

<!-- Como Começamos -->
<Section variant="white">
    <div class="section-header">
        <h2>Como <b>começamos</b></h2>
        <p>Do primeiro contato até a primeira sessão.</p>
    </div>
    <div class="colunas">
        {#each firstMessageSteps as step, index}
            <article>
                <span class="numero">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
            </article>
        {/each}
    </div>
</Section>

<!-- Informações práticas e Mapa -->
<Section variant="beige">
    <div class="colunas praticas">
        <article>
            <h2>Atendimento presencial</h2>
            <p>
                <strong
                    >{siteProfile.address.neighborhood} - {siteProfile.address.city} ({siteProfile.address.state})</strong
                >
            </p>
            <p>
                {getFullStreetAddress()} - {siteProfile.address.neighborhood}, {siteProfile.address.city} - {siteProfile.address.state}, CEP {siteProfile.address.postalCode}
            </p>
        </article>

        <article>
            <h2>Horário de atendimento</h2>
            <p><strong>{siteProfile.hours.displayDays}</strong></p>
            <p>{siteProfile.hours.displayTime}</p>
            <p>Sessões individuais com {siteProfile.sessionMinutes.individual} minutos.</p>
        </article>
    </div>

    <div class="mapa">
        <iframe
            src={siteProfile.externalLinks.googleMapsEmbed}
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Localização do consultório - Bernardo Carielo"
        ></iframe>
    </div>
    <p class="depois-do-mapa">
        O consultório fica em frente à UFES, no coração de Jardim da Penha.
        <a
            href={siteProfile.externalLinks.googleMapsPlace}
            target="_blank"
            rel="noopener"
        >
            Ver no Google Maps
        </a>
    </p>
</Section>

<!-- CTA Final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>Ainda com <b class="sub">dúvidas?</b></h2>
        <p>
            Pode escrever mesmo assim. Não é preciso ter tudo claro para marcar uma primeira sessão.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.default)}
            variant="secondary"
        >
            Vamos conversar?
        </Button>
    </div>
</Section>

<style>
    article h2 {
        font-size: 1.35rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 1.25;
    }

    article .lk {
        margin-top: 1.2rem;
        overflow-wrap: anywhere;
    }

    .importante {
        max-width: 44em;
        margin-top: 2.6rem;
        color: var(--tinta-2);
    }

    .mapa {
        margin-top: clamp(36px, 4vw, 56px);
    }

    .depois-do-mapa {
        margin-top: 1.2rem;
        color: var(--tinta-2);
    }
</style>
