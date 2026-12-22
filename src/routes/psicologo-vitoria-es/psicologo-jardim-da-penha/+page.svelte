<script lang="ts">
    import "$lib/styles/location.css";
    import { Section, Button, Breadcrumb, SEO } from "$lib";
    import {
        ChevronDown,
        MapPin,
        Phone,
    } from "lucide-svelte";
    import { buildWhatsAppUrl, schemaIds, siteProfile } from "$lib/data/siteProfile";
    import {
        organizationFullNode,
        personNode,
        vitoriaCity,
        websiteNode,
    } from "$lib/seo/entities";

    const whatsappUrl = buildWhatsAppUrl(
        "Olá, Bernardo. Vi a página do consultório em Jardim da Penha e gostaria de saber sobre horários para psicoterapia.",
    );

    const faqContent = [
        {
            question: "Onde fica o consultório?",
            answer: "Na Rua Darcy Grijó, 50, sala 409, Ed. Madison Office Tower, em Jardim da Penha, Vitória. O prédio fica em frente à UFES.",
        },
        {
            question: "Quais são os horários?",
            answer: "Atendo de segunda a sexta, das 13h30 às 21h. Me diga por mensagem quais dias ficam melhores para você, e vejo o que está livre.",
        },
        {
            question: "Tem onde estacionar?",
            answer: "Há vagas na rua, ao redor do prédio. Se você vem de carro, vale chegar alguns minutos antes.",
        },
        {
            question: "Posso alternar entre presencial e online?",
            answer: "Podemos conversar sobre isso. Há quem venha ao consultório e, em uma semana de viagem ou de muito trabalho, prefira fazer a sessão online para não interromper.",
        },
        {
            question: "Como marco a primeira sessão?",
            answer: "Me escreva pelo WhatsApp ou veja a agenda online. Não precisa contar tudo por mensagem. Combinamos o horário e conversamos com calma no encontro.",
        },
    ];

    let faqItems = $state(faqContent.map((item) => ({ ...item, open: false })));

    function toggleFaq(index: number) {
        faqItems = faqItems.map((item, i) => ({
            ...item,
            open: i === index ? !item.open : false,
        }));
    }

    const pageUrl = `${siteProfile.siteUrl}/psicologo-vitoria-es/psicologo-jardim-da-penha/`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            websiteNode(),
            organizationFullNode(),
            personNode(),
            {
                "@type": "WebPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: "Psicólogo em Jardim da Penha | Consultório perto da UFES",
                description:
                    "Psicólogo em Jardim da Penha, Vitória ES, em frente à UFES. Psicoterapia individual e terapia de casal, de segunda a sexta, das 13h30 às 21h.",
                inLanguage: "pt-BR",
                isPartOf: { "@id": schemaIds.website },
                about: { "@id": schemaIds.organization },
            },
            {
                "@type": "FAQPage",
                "@id": `${pageUrl}#faq`,
                mainEntity: faqContent.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: item.answer,
                    },
                })),
            },
            {
                "@type": "Service",
                "@id": `${pageUrl}#service`,
                name: "Atendimento psicológico em Jardim da Penha, Vitória ES",
                serviceType: "Psicoterapia",
                provider: { "@id": schemaIds.organization },
                areaServed: {
                    "@type": "Place",
                    name: "Jardim da Penha",
                    containedInPlace: vitoriaCity,
                },
            },
        ],
    };
</script>

<SEO
    title="Psicólogo em Jardim da Penha | Consultório perto da UFES"
    description="Psicólogo em Jardim da Penha, Vitória ES, em frente à UFES. Psicoterapia individual e terapia de casal, de segunda a sexta, das 13h30 às 21h."
    canonical={pageUrl}
    {jsonLd}
    preloadImage="/images/consultorio/espaco-privado-600w.webp"
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Psicólogo em Jardim da Penha" },
    ]}
/>

<!-- Hero -->
<section class="location-hero">
    <div class="container">
        <div class="hero-grid">
            <div class="hero-content">
                <h1>Psicólogo em Jardim da Penha</h1>
                <p class="hero-description">
                    Meu consultório fica em Jardim da Penha, em frente à UFES, no Ed. Madison
                    Office Tower. Atendo adultos em
                    <a href="/servicos/psicoterapia-individual/">psicoterapia individual</a> e também
                    <a href="/servicos/terapia-de-casal/">casais</a>, de segunda a sexta, das 13h30 às
                    21h.
                </p>
                <div class="hero-buttons">
                    <Button href={whatsappUrl} variant="primary">
                        <Phone size={20} /> Falar pelo WhatsApp
                    </Button>
                    <Button href="/agendar/" variant="outline">Ver agenda online</Button>
                </div>
                <div class="hero-local-facts">
                    <span>Jardim da Penha</span>
                    <span>Em frente à UFES</span>
                    <span>Madison Office Tower</span>
                </div>
            </div>
            <div class="hero-image">
                <picture>
                    <source
                        type="image/avif"
                        srcset="/images/consultorio/espaco-privado-300w.avif 300w,
                                /images/consultorio/espaco-privado-400w.avif 400w,
                                /images/consultorio/espaco-privado-600w.avif 600w,
                                /images/consultorio/espaco-privado-800w.avif 800w"
                        sizes="(max-width: 480px) 300px, (max-width: 768px) 450px, 450px"
                    />
                    <img
                        src="/images/consultorio/espaco-privado-600w.webp"
                        srcset="/images/consultorio/espaco-privado-300w.webp 300w,
                                /images/consultorio/espaco-privado-400w.webp 400w,
                                /images/consultorio/espaco-privado-600w.webp 600w,
                                /images/consultorio/espaco-privado-800w.webp 800w"
                        sizes="(max-width: 480px) 300px, (max-width: 768px) 450px, 450px"
                        alt="Consultório de psicologia em Jardim da Penha, Vitória ES, em frente à UFES"
                        width="600"
                        height="450"
                        loading="eager"
                        fetchpriority="high"
                    />
                </picture>
            </div>
        </div>
    </div>
</section>

<!-- Consultório + Endereço -->
<Section variant="beige">
    <div class="section-header section-header--left">
        <span class="section-kicker">Consultório</span>
        <h2>Como chegar</h2>
    </div>
    <div class="content-block">
        <p>
            O endereço é <strong>Rua Darcy Grijó, 50, sala 409</strong>, no Ed. Madison Office Tower.
            É o prédio branco da foto, em frente à UFES.
        </p>
        <p>
            Se você vem de outro bairro de Vitória, chega pela Reta da Penha ou pela Av. Fernando
            Ferrari. Há vagas na rua, ao redor do prédio.
        </p>
        <img
            class="fachada"
            src="/images/consultorio/fachada-madison-800w.webp"
            srcset="/images/consultorio/fachada-madison-400w.webp 400w,
                    /images/consultorio/fachada-madison-800w.webp 800w"
            sizes="(max-width: 600px) calc(100vw - 2.5rem), 560px"
            alt="Fachada do Ed. Madison Office Tower, prédio do consultório em Jardim da Penha"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
        />
        <div class="map-container map-container-full">
            <iframe
                src={siteProfile.externalLinks.googleMapsEmbed}
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Localização do consultório em Jardim da Penha"
            ></iframe>
        </div>
        <div class="map-action">
            <a
                href={siteProfile.externalLinks.googleMapsPlace}
                target="_blank"
                rel="noopener"
                class="map-link"
            >
                <MapPin size={20} /> Abrir no Google Maps
            </a>
        </div>
    </div>
</Section>

<!-- Bairro: por que a distância conta -->
<Section variant="white">
    <div class="section-header section-header--left">
        <span class="section-kicker">Bairro</span>
        <h2>Fazer terapia perto da sua rotina</h2>
    </div>
    <div class="content-block service-content--links">
        <p>
            A terapia costuma ser semanal, e o caminho até ela também pesa. Quando o consultório fica
            perto de casa, do trabalho ou da faculdade, é mais fácil manter o horário naquelas semanas
            em que tudo aperta.
        </p>
        <p>
            Muitas pessoas que atendo moram no bairro ou passam por aqui por causa da UFES. Se você
            estuda na universidade, escrevi também sobre
            <a href="/psicoterapia/terapia-para-estudantes-ufes-vitoria/">terapia para estudantes da UFES</a>.
        </p>
        <p>
            A distância não é o único critério. Importa que você se sinta à vontade com quem vai
            escutar você. Para isso, pode ajudar o texto sobre
            <a href="/psicoterapia/como-escolher-psicologo-em-vitoria-es/">como escolher um psicólogo em Vitória</a>.
            Se o bairro ficar longe para você, também atendo
            <a href="/servicos/terapia-online/">online</a>.
        </p>
    </div>
</Section>

<!-- Quem vai te atender -->
<Section variant="beige" id="quem-atende">
    <div class="section-header section-header--left">
        <span class="section-kicker">Quem sou</span>
        <h2>Quem vai te atender</h2>
    </div>
    <div class="about-grid">
        <picture>
            <source
                type="image/avif"
                srcset="/images/sobre/foto-profissional-psicologo-bernardo2-225w.avif 225w,
                        /images/sobre/foto-profissional-psicologo-bernardo2-450w.avif 450w"
                sizes="(max-width: 768px) 200px, 250px"
            />
            <img
                src="/images/sobre/foto-profissional-psicologo-bernardo2-225w.webp"
                srcset="/images/sobre/foto-profissional-psicologo-bernardo2-225w.webp 225w,
                        /images/sobre/foto-profissional-psicologo-bernardo2-450w.webp 450w"
                sizes="(max-width: 768px) 200px, 250px"
                alt="Bernardo Carielo, psicólogo clínico (CRP 16/5527) em Jardim da Penha, Vitória ES"
                width="250"
                height="333"
                loading="lazy"
                decoding="async"
            />
        </picture>
        <div>
            <h2 class="about-name">Bernardo Carielo</h2>
            <p class="crp-badge">CRP-16/5527 · Psicólogo Humanista</p>
            <p>
                Sou psicólogo clínico e trabalho com a <strong>Abordagem Centrada na Pessoa</strong>.
                As pessoas me procuram sobretudo para falar de
                <a href="/experiencia/relacionamento/">relacionamentos</a>, de
                <a href="/experiencia/ansiedade/">ansiedade</a> e de decisões difíceis. Também faço
                <a href="/servicos/psicologo-para-homens/">psicoterapia para homens</a>.
            </p>
            <a href="/sobre/">Conheça meu trabalho e minha formação →</a>
        </div>
    </div>
</Section>

<!-- FAQ -->
<Section variant="white" id="faq">
    <div class="section-header section-header--left">
        <span class="section-kicker">Perguntas frequentes</span>
        <h2>Antes de marcar</h2>
    </div>
    <div class="loc-faq-container">
        {#each faqItems as item, index}
            <details class="loc-faq-item" bind:open={item.open}>
                <summary
                    onclick={(e) => {
                        e.preventDefault();
                        toggleFaq(index);
                    }}
                >
                    <span>{item.question}</span>
                    <ChevronDown
                        size={20}
                        class={item.open ? "loc-faq-chevron open" : "loc-faq-chevron"}
                    />
                </summary>
                <div class="loc-faq-answer"><p>{item.answer}</p></div>
            </details>
        {/each}
    </div>
</Section>

<!-- CTA final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>O consultório fica aqui no bairro</h2>
        <p>
            Se o bairro cabe na sua rotina, basta me escrever. Combinamos o horário e conversamos com
            calma no nosso encontro.
        </p>
        <Button href={whatsappUrl} variant="secondary" size="lg">
            <Phone size={20} /> Falar pelo WhatsApp
        </Button>
        <p class="response-time">Respondo geralmente no mesmo dia útil</p>
    </div>
</Section>

<style>
    .hero-local-facts {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin-top: 1rem;
    }

    .hero-local-facts span {
        padding: 0.45rem 0.85rem;
        border-radius: 999px;
        background: rgba(8, 186, 156, 0.08);
        color: var(--primary-dark);
        font-weight: 600;
        font-size: 0.92rem;
    }

    .content-block {
        max-width: 760px;
    }

    .content-block p {
        font-size: 1.05rem;
        line-height: 1.75;
        margin-bottom: 1.1rem;
    }

    .content-block p:last-child {
        margin-bottom: 0;
    }

    .section-header--left {
        text-align: left;
        max-width: 760px;
        margin-left: 0;
        margin-right: 0;
    }

    .map-container-full {
        margin-top: 2rem;
    }

    .map-action {
        text-align: center;
        margin-top: 1rem;
    }

    .about-grid p a {
        color: var(--primary-dark);
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    @media (max-width: 968px) {
        .hero-grid .hero-image {
            width: fit-content;
            margin: 0 auto;
        }
    }

    .fachada {
        display: block;
        width: 100%;
        max-width: 560px;
        height: auto;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-sm);
    }

    .about-name {
        font-size: 1.75rem;
        font-weight: 700;
        margin-bottom: 0.25rem;
        line-height: 1.2;
        color: var(--primary-color);
    }
</style>
