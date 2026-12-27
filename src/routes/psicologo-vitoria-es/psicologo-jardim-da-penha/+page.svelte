<script lang="ts">
    import { Section, Button, Breadcrumb, SEO, Faq, Foto } from "$lib";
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
            answer: "Me escreva pelo WhatsApp ou veja os horários disponíveis. Não precisa contar tudo por mensagem. Combinamos o horário e conversamos com calma no encontro.",
        },
    ];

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
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Psicólogo em Jardim da Penha" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1>Psicólogo em <b>Jardim da Penha</b></h1>
            <p>
                Meu consultório fica em Jardim da Penha, em frente à UFES, no Ed. Madison
                Office Tower. Atendo adultos em
                <a href="/servicos/psicoterapia-individual/">psicoterapia individual</a> e também
                <a href="/servicos/terapia-de-casal/">casais</a>, de segunda a sexta, das 13h30 às
                21h.
            </p>
            <div class="botoes">
                <Button href={whatsappUrl} variant="primary">
                    Falar pelo WhatsApp
                </Button>
                <Button href="/agendar/" variant="outline">Ver horários disponíveis</Button>
            </div>
            <div class="fatinhos quadro">
                <p>Jardim da Penha</p>
                <p>Em frente à UFES</p>
                <p>Madison Office Tower</p>
            </div>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="visao"
            larguras={[780, 1200, 2000]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Consultório de psicologia em Jardim da Penha, Vitória ES, em frente à UFES"
            width={2000}
            height={1500}
            prioridade
        />
    </div>
</section>

<!-- Consultório + Endereço -->
<Section variant="white">
    <div class="duas">
        <h2>Como <b>chegar</b></h2>
        <div class="texto">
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
                sizes="(max-width: 1000px) 92vw, 55vw"
                alt="Fachada do Ed. Madison Office Tower, prédio do consultório em Jardim da Penha"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
            />
            <div class="mapa">
                <iframe
                    src={siteProfile.externalLinks.googleMapsEmbed}
                    allowfullscreen
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    title="Localização do consultório em Jardim da Penha"
                ></iframe>
            </div>
            <div>
                <a
                    href={siteProfile.externalLinks.googleMapsPlace}
                    target="_blank"
                    rel="noopener"
                    class="map-link"
                >
                    Abrir no Google Maps
                </a>
            </div>
        </div>
    </div>
</Section>

<!-- Bairro: por que a distância conta -->
<Section variant="white">
    <div class="duas">
        <h2>Fazer terapia <b>perto da sua rotina</b></h2>
        <div class="texto">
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
    </div>
</Section>

<!-- Quem vai te atender -->
<Section variant="beige" id="quem-atende">
    <div class="duas">
        <div>
            <h2>Quem vai <b>te atender</b></h2>
            <div class="retrato">
                <Foto
                    nome="bernardo"
                    larguras={[780, 1200, 1800]}
                    sizes="(max-width: 1000px) 60vw, 30vw"
                    alt="Bernardo Carielo, psicólogo clínico (CRP 16/5527) em Jardim da Penha, Vitória ES"
                    width={1800}
                    height={2064}
                />
            </div>
        </div>
        <div class="texto">
            <h3>Bernardo Carielo</h3>
            <p class="crp-badge">CRP-16/5527 · Psicólogo Humanista</p>
            <p>
                Sou psicólogo clínico e trabalho com a <strong>Abordagem Centrada na Pessoa</strong>.
                As pessoas me procuram sobretudo para falar de
                <a href="/experiencia/relacionamento/">relacionamentos</a>, de
                <a href="/experiencia/ansiedade/">ansiedade</a> e de decisões difíceis. Também faço
                <a href="/servicos/psicologo-para-homens/">psicoterapia para homens</a>.
            </p>
            <a class="lk" href="/sobre/">Conheça meu trabalho e minha formação</a>
        </div>
    </div>
</Section>

<!-- FAQ -->
<Section variant="white" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Antes <b>de marcar</b></h2>
    </div>
        <Faq items={faqContent} />
    </div>
</Section>

<!-- CTA final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>O consultório fica <b class="sub">aqui no bairro</b></h2>
        <p>
            Se o bairro cabe na sua rotina, basta me escrever. Combinamos o horário e conversamos com
            calma no nosso encontro.
        </p>
        <Button href={whatsappUrl} variant="secondary">
            Falar pelo WhatsApp
        </Button>
        <p>Respondo geralmente no mesmo dia útil</p>
    </div>
</Section>

<style>
    .fachada {
        width: 100%;
        margin-block: 2rem 1.2rem;
        border-radius: 16px;
        filter: saturate(0.82);
    }

    .retrato {
        max-width: 420px;
        margin-top: 2rem;
    }

    .retrato :global(img) {
        border-radius: 16px;
    }

    .crp-badge {
        color: var(--tinta-2);
    }

    .texto .lk {
        margin-top: 0.8rem;
    }
</style>
