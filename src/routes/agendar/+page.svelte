<script lang="ts">
    import LazyDoctoraliaWidget from "$lib/components/LazyDoctoraliaWidget.svelte";
    import { Section, Button, Breadcrumb, SEO, buildWhatsAppUrl, whatsappMessages, getFullStreetAddress, schemaIds, siteProfile } from "$lib";
    import { entityNodes } from "$lib/seo/entities";
    import {
        Calendar,
        ChevronDown,
        Mail,
        Phone,
    } from "lucide-svelte";


    let faqItems = [
        {
            question: "Como funciona o agendamento online?",
            answer: "O agendamento é feito pela plataforma Doctoralia, integrada nesta página. Você escolhe uma data e horário disponível no calendário, preenche seus dados de contato e recebe confirmação por e-mail.",
            open: false,
        },
        {
            question: "Posso cancelar ou remarcar minha consulta?",
            answer: `Sim. Você pode cancelar ou remarcar pela plataforma Doctoralia ou entrando em contato pelo WhatsApp ${siteProfile.phoneDisplay}. O ideal é avisar com pelo menos 24 horas de antecedência. Quando o cancelamento é realizado com menos de 24 horas de antecedência, a sessão é cobrada integralmente.`,
            open: false,
        },
        {
            question: "O atendimento é presencial ou online?",
            answer: "Ofereço as duas modalidades. No momento do agendamento, você pode escolher entre atendimento presencial no consultório em Jardim da Penha, Vitória, ou atendimento online via videochamada.",
            open: false,
        },
        {
            question: "Quanto tempo dura cada sessão?",
            answer: `Cada sessão individual tem duração média de ${siteProfile.sessionMinutes.individual} minutos. A frequência costuma ser semanal, mas pode ser ajustada conforme a necessidade.`,
            open: false,
        },
    ];

    function toggleFaq(index: number) {
        faqItems = faqItems.map((item, i) => ({
            ...item,
            open: i === index ? !item.open : false,
        }));
    }

    const agendarSchema = {
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/agendar/#webpage",
                url: "https://psicologobernardo.com.br/agendar/",
                name: "Agendar consulta | Psicólogo Bernardo Carielo em Vitória ES",
                inLanguage: "pt-BR",
                isPartOf: { "@id": schemaIds.website },
                about: { "@id": schemaIds.organization },
            },
            {
                "@type": "FAQPage",
                "@id": "https://psicologobernardo.com.br/agendar/#faq",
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
    };
</script>

<SEO
    title="Agendar consulta | Psicólogo Bernardo Carielo em Vitória ES"
    description="Agende sua consulta com psicólogo em Vitória ES. Atendimento presencial e online com Bernardo Carielo, com agenda online e WhatsApp para tirar dúvidas antes da primeira sessão."
    canonical="https://psicologobernardo.com.br/agendar/"
    jsonLd={agendarSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Agendar" },
    ]}
/>

<!-- Hero -->
<section class="agendar-hero">
    <div class="container agendar-hero__content">
        <span class="agendar-hero__eyebrow">Agendar</span>
        <h1>Marque sua sessão</h1>
        <p class="hero-subtitle">
            O jeito mais rápido é me escrever pelo WhatsApp. Se preferir, escolha um horário na
            agenda abaixo. Atendo em Jardim da Penha, Vitória, e online.
        </p>
        <div class="agendar-hero__actions">
            <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="secondary" size="lg">
                <Phone size={20} />
                Combinar pelo WhatsApp
            </Button>
            <Button href="#agendar" variant="outline" size="lg">
                <Calendar size={20} />
                Ver agenda online
            </Button>
        </div>
    </div>
</section>

<!-- Agenda -->
<Section variant="white" id="agendar">
    <div class="agenda-shell">
        <h2>Agenda online</h2>
        <LazyDoctoraliaWidget />
    </div>
</Section>

<!-- FAQ -->
<Section variant="beige" id="faq">
    <div class="section-header">
        <h2>Perguntas frequentes sobre agendamento</h2>
        <p>O que costumam me perguntar antes de marcar.</p>
    </div>

    <div class="faq-container">
        {#each faqItems as item, index}
            <details class="faq-item" bind:open={item.open}>
                <summary
                    class="faq-question"
                    onclick={(e) => {
                        e.preventDefault();
                        toggleFaq(index);
                    }}
                >
                    <span>{item.question}</span>
                    <ChevronDown
                        size={20}
                        class={item.open ? "chevron open" : "chevron"}
                    />
                </summary>
                <div class="faq-answer">
                    <p>{item.answer}</p>
                </div>
            </details>
        {/each}
    </div>
</Section>

<!-- Contato Alternativo -->
<Section variant="white">
    <div class="contact-support">
        <h2>Ficou com alguma dúvida?</h2>
        <p>
            Me escreva antes de marcar. Conversamos sobre formato, valor e horário.
        </p>
        <div class="contact-support__actions">
            <Button
                href={buildWhatsAppUrl("Olá, gostaria de tirar uma dúvida antes de agendar.")}
                variant="primary"
                size="lg"
            >
                <Phone size={20} />
                Falar no WhatsApp
            </Button>
            <Button
                href={`mailto:${siteProfile.officialEmail}`}
                variant="outline"
                size="lg"
            >
                <Mail size={20} />
                Enviar Email
            </Button>
        </div>
        <div class="support-summary">
            <p><strong>Endereço:</strong> {getFullStreetAddress()}, {siteProfile.address.neighborhood}, {siteProfile.address.city}/{siteProfile.address.state}</p>
            <p><strong>Horário:</strong> {siteProfile.hours.displayDays}, {siteProfile.hours.displayTime}</p>
            <p><strong>{siteProfile.crp}</strong></p>
        </div>
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient" id="cta">
    <div class="cta-content">
        <h2>Basta me escrever</h2>
        <p>Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="secondary" size="lg">
            <Phone size={20} />
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>

<style>
    /* Hero */
    .agendar-hero {
        background: linear-gradient(
            135deg,
            var(--primary-color) 0%,
            var(--primary-dark) 100%
        );
        padding: calc(var(--header-height) + 2.5rem) 0 4rem;
        color: var(--white);
    }

    .agendar-hero__content {
        text-align: center;
        max-width: 760px;
    }

    .agendar-hero__eyebrow {
        display: inline-flex;
        padding: 0.4rem 0.8rem;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.16);
        color: var(--white);
        font-size: 0.82rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        margin-bottom: 1rem;
    }

    .agendar-hero h1 {
        color: var(--white);
    }

    .hero-subtitle {
        font-size: var(--text-lg);
        color: rgba(255, 255, 255, 0.9);
        max-width: 700px;
        margin: 1rem auto 0;
    }

    .agendar-hero__actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
        margin-top: 1.5rem;
    }

    /* Fix outline button contrast in dark hero */
    .agendar-hero__actions :global(.btn-outline) {
        border-color: rgba(255, 255, 255, 0.6) !important;
        color: var(--white) !important;
    }

    .agendar-hero__actions :global(.btn-outline *) {
        color: var(--white) !important;
    }

    .agendar-hero__actions :global(.btn-outline:hover) {
        background: rgba(255, 255, 255, 0.15) !important;
        border-color: var(--white) !important;
    }

    /* FAQ */
    .faq-container {
        max-width: 800px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .faq-item {
        background: var(--white);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-sm);
        border: 1px solid rgba(8, 186, 156, 0.08);
        overflow: hidden;
        transition: box-shadow 0.2s ease;
    }

    .faq-item[open] {
        box-shadow: var(--shadow-md);
    }

    .faq-question {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.25rem 1.5rem;
        cursor: pointer;
        font-weight: 600;
        color: var(--text-color);
        list-style: none;
    }

    .faq-question span {
        flex: 1;
        padding-right: 1.5rem;
    }

    .faq-question :global(.chevron) {
        transition: transform 0.3s ease;
        color: var(--primary-color);
    }

    .faq-question :global(.chevron.open) {
        transform: rotate(180deg);
    }

    .faq-answer {
        padding: 0 1.5rem 1.5rem;
    }

    .faq-answer p {
        color: var(--text-light);
        line-height: 1.75;
        margin: 0;
    }

    /* Agenda */
    .agenda-shell {
        max-width: 900px;
        margin: 0 auto;
        text-align: center;
    }

    /* Contact Support */
    .contact-support {
        max-width: 820px;
        margin: 0 auto;
        text-align: center;
    }

    .contact-support p {
        color: var(--text-light);
        line-height: 1.8;
    }

    .contact-support__actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
        margin: 1.5rem 0;
    }

    .support-summary {
        padding: 1.5rem;
        border-radius: var(--radius-lg);
        background: var(--secondary-light);
    }

    .support-summary p {
        margin-bottom: 0.5rem;
    }

    .support-summary p:last-child {
        margin-bottom: 0;
    }

    /* CTA */
    .cta-content {
        text-align: center;
        max-width: 600px;
        margin: 0 auto;
    }

    .cta-content h2 {
        color: var(--white);
        margin-bottom: 1rem;
    }

    .cta-content p {
        color: rgba(255, 255, 255, 0.9);
        font-size: var(--text-lg);
        margin-bottom: 2rem;
    }

    /* Responsive */
    @media (max-width: 640px) {
        .agendar-hero__actions,
        .contact-support__actions {
            flex-direction: column;
        }
    }
</style>
