<script lang="ts">
    import LazyDoctoraliaWidget from "$lib/components/LazyDoctoraliaWidget.svelte";
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        buildWhatsAppUrl,
        whatsappMessages,
        getFullStreetAddress,
        schemaIds,
        siteProfile,
        Faq,
    } from "$lib";
    import { entityNodes } from "$lib/seo/entities";


    const faqItems = [
        {
            question: "Como funciona o agendamento online?",
            answer: "O agendamento é feito pela plataforma Doctoralia, integrada nesta página. Você escolhe uma data e horário disponível no calendário, preenche seus dados de contato e recebe confirmação por e-mail.",
        
        },
        {
            question: "Posso cancelar ou remarcar minha consulta?",
            answer: `Sim. Você pode cancelar ou remarcar pela plataforma Doctoralia ou entrando em contato pelo WhatsApp ${siteProfile.phoneDisplay}. O ideal é avisar com pelo menos 24 horas de antecedência. Quando o cancelamento é realizado com menos de 24 horas de antecedência, a sessão é cobrada integralmente.`,
        
        },
        {
            question: "O atendimento é presencial ou online?",
            answer: "Ofereço as duas modalidades. No momento do agendamento, você pode escolher entre atendimento presencial no consultório em Jardim da Penha, Vitória, ou atendimento online via videochamada.",
        
        },
        {
            question: "Quanto tempo dura cada sessão?",
            answer: `Cada sessão individual tem duração média de ${siteProfile.sessionMinutes.individual} minutos. A frequência costuma ser semanal, mas pode ser ajustada conforme a necessidade.`,
        
        },
    ];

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
<section class="topo">
    <div class="container topo__texto">
        <p class="rotulo">Agendar</p>
        <h1><b>Marque</b> sua sessão</h1>
        <p>
            O jeito mais rápido é me escrever pelo WhatsApp. Se preferir, escolha um horário na
            agenda abaixo. Atendo em Jardim da Penha, Vitória, e online.
        </p>
        <div class="botoes">
            <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="primary">
                Combinar pelo WhatsApp
            </Button>
            <Button href="#agendar" variant="outline">
                Ver horários disponíveis
            </Button>
        </div>
    </div>
</section>

<!-- Agenda -->
<Section variant="white" id="agendar">
    <div class="duas">
        <h2>Agenda <b>online</b></h2>
        <div><LazyDoctoraliaWidget /></div>
    </div>
</Section>

<!-- FAQ -->
<Section variant="beige" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Perguntas frequentes <b>sobre agendamento</b></h2>
        <p>O que costumam me perguntar antes de marcar.</p>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<!-- Contato Alternativo -->
<Section variant="white">
    <div class="duas">
        <h2>Ficou com <b>alguma dúvida?</b></h2>
        <div>
            <p>
                Me escreva antes de marcar. Conversamos sobre formato, valor e horário.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl("Olá, gostaria de tirar uma dúvida antes de agendar.")}
                    variant="primary"
                >
                    Falar no WhatsApp
                </Button>
                <Button
                    href={`mailto:${siteProfile.officialEmail}`}
                    variant="outline"
                >
                    Enviar Email
                </Button>
            </div>
            <div class="support-summary">
                <p><strong>Endereço:</strong> {getFullStreetAddress()}, {siteProfile.address.neighborhood}, {siteProfile.address.city}/{siteProfile.address.state}</p>
                <p><strong>Horário:</strong> {siteProfile.hours.displayDays}, {siteProfile.hours.displayTime}</p>
                <p><strong>{siteProfile.crp}</strong></p>
            </div>
        </div>
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient" id="cta">
    <div class="cta-content">
        <h2 class="curto">Basta <b class="sub">me escrever</b></h2>
        <p>Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="secondary">
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>

<style>
    .botoes {
        margin-top: 1.4rem;
    }

    .support-summary {
        margin-top: 2rem;
        color: var(--tinta-2);
    }
</style>
