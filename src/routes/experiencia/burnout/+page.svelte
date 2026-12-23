<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        buildWhatsAppUrl,
        whatsappMessages,
        schemaIds,
        Faq,
        Foto,
    } from "$lib";

    const faqItems = [
        {
            question: "Como sei se tenho burnout ou apenas estresse?",
            answer: "O estresse geralmente é temporário e melhora quando a situação estressante passa. O burnout é um estado crônico de esgotamento que persiste e afeta várias áreas da vida. Se você sente exaustão constante, distanciamento emocional do trabalho e queda de produtividade há semanas ou meses, pode ser burnout.",
        },
        {
            question:
                "Preciso me afastar do trabalho para lidar com o burnout?",
            answer: "Depende da gravidade. Em alguns casos, o afastamento pode ser necessário para recuperação. Em outros, é possível trabalhar o burnout na terapia enquanto mantém suas atividades. Cada caso é avaliado individualmente.",
        },
        {
            question: "A terapia para burnout é diferente?",
            answer: "A abordagem terapêutica é a mesma — escuta empática, acolhimento e respeito ao seu ritmo. No entanto, trabalhamos questões específicas relacionadas ao ambiente de trabalho, limites pessoais, expectativas e o que é significativo para você.",
        },
        {
            question: "Posso fazer o atendimento online?",
            answer: "Sim! O atendimento online é especialmente indicado para quem tem uma rotina agitada. A qualidade do atendimento é a mesma, e você pode fazer a terapia do conforto da sua casa.",
        },
    ];

    let experienceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/experiencia/burnout/#webpage",
                url: "https://psicologobernardo.com.br/experiencia/burnout/",
                name: "Psicólogo para Burnout em Vitória ES – Síndrome de Esgotamento Profissional",
                inLanguage: "pt-BR",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                mainEntity: {
                    "@id": "https://psicologobernardo.com.br/experiencia/burnout/#article",
                },
            },
            {
                "@type": "Article",
                "@id": "https://psicologobernardo.com.br/experiencia/burnout/#article",
                headline: "Psicólogo para Burnout em Vitória ES – Síndrome de Esgotamento Profissional",
                name: "Psicólogo para Burnout em Vitória ES – Síndrome de Esgotamento Profissional",
                datePublished: "2025-12-16",
                dateModified: "2026-12-22",
                description:
                    "Psicólogo para burnout em Vitória ES. Acompanhamento para esgotamento profissional com a Abordagem Centrada na Pessoa. Atendimento presencial em Jardim da Penha e online.",
                author: {
                    "@id": schemaIds.person,
                },
                publisher: {
                    "@id": schemaIds.organization,
                },
                image: {
                    "@type": "ImageObject",
                    url: "https://psicologobernardo.com.br/images/experiencia/burnout-350.avif",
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
                "@id": "https://psicologobernardo.com.br/experiencia/burnout/#faq",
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
    title="Psicólogo para Burnout em Vitória ES – Síndrome de Esgotamento Profissional"
    description="Psicólogo para burnout em Vitória ES. Acompanhamento para esgotamento profissional com a Abordagem Centrada na Pessoa. Atendimento presencial em Jardim da Penha e online."
    canonical="https://psicologobernardo.com.br/experiencia/burnout/"
    jsonLd={experienceSchema}
/>

<!-- Breadcrumb -->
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
            <h1>Psicólogo para <b>Burnout</b> em Vitória ES</h1>
            <p>
                Um espaço de escuta para quem enfrenta esgotamento profissional e
                emocional
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.default)}
                    variant="primary"
                >
                    Agendar primeira sessão
                </Button>
                <Button href="/servicos/psicoterapia-individual/" variant="outline">
                    Ver psicoterapia individual
                </Button>
            </div>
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
        <div class="answer-box">
            <p>Se você busca apoio para burnout em Vitória, o atendimento acontece em consultório em Jardim da Penha, presencial, e também online. O esgotamento profissional não precisa ser enfrentado sozinho. Na Abordagem Centrada na Pessoa, trabalhamos o que está por trás do cansaço, dos limites e do que ainda faz sentido para você.</p>
        </div>
        <h2>Você está se sentindo esgotado pelo trabalho?</h2>
        <p>
            Acordar já cansado. Sentir que o trabalho consome toda sua energia.
            Ter dificuldade para se desligar mesmo nos finais de semana. Perder
            o sentido naquilo que antes era significativo. Esses são sinais que
            não devem ser ignorados.
        </p>
        <p>
            A <strong>Síndrome de Burnout</strong> — ou Síndrome do Esgotamento Profissional
            — é reconhecida pela OMS como um fenômeno ocupacional. Ela acontece quando
            o estresse crônico no trabalho não é adequadamente gerenciado.
        </p>

        <h2>Sinais de Burnout</h2>
        <p>O burnout se manifesta em três dimensões principais:</p>
        <ul>
            <li>
                <strong>Exaustão emocional</strong> — sensação de estar emocionalmente
                esgotado, sem energia para as demandas do dia a dia
            </li>
            <li>
                <strong>Despersonalização/Cinismo</strong> — distanciamento emocional,
                sentimento de indiferença em relação ao trabalho
            </li>
            <li>
                <strong>Redução da realização pessoal</strong> — sensação de incompetência,
                queda na produtividade
            </li>
        </ul>
        <p>Outros sinais comuns incluem:</p>
        <ul>
            <li>Cansaço constante, mesmo após descansar</li>
            <li>Dores de cabeça, musculares ou problemas de sono</li>
            <li>Irritabilidade e mudanças de humor</li>
            <li>Dificuldade de concentração</li>
            <li>Sensação de fracasso ou inadequação</li>
            <li>Isolamento social</li>
        </ul>

        <h2>Como a psicoterapia pode ajudar?</h2>
        <p>
            Na <strong>Abordagem Centrada na Pessoa</strong>, eu ofereço um
            espaço acolhedor para você poder falar sobre suas experiências,
            pressões e frustrações relacionadas ao trabalho.
        </p>
        <p>A terapia pode ajudar você a:</p>
        <ul>
            <li>
                <strong>Reconhecer</strong> os limites do seu corpo e da sua mente
            </li>
            <li>
                <strong>Compreender</strong> os fatores que contribuem para o esgotamento
            </li>
            <li>
                <strong>Resgatar</strong> o que é importante e significativo para
                você
            </li>
            <li>
                <strong>Desenvolver</strong> recursos para lidar com o estresse de
                forma mais saudável
            </li>
            <li>
                <strong>Fazer escolhas</strong> mais alinhadas com suas necessidades
                e valores
            </li>
        </ul>
    </article>
</Section>

<Section variant="beige">
    <div class="cta-box">
        <h3>Se você sente que é hora <b>de cuidar disso</b></h3>
        <p>
            Basta me escrever. Combinamos o horário e conversamos com calma no nosso encontro.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.default)}
            variant="primary"
        >
            Falar no WhatsApp
        </Button>
    </div>
</Section>

<Section variant="white">
    <div class="related-links duas">
        <h3>Veja também</h3>
        <ul>
            <li>
                <a href="/servicos/psicoterapia-individual/"
                    >Psicoterapia Individual</a
                >
            </li>
            <li><a href="/servicos/terapia-online/">Terapia Online</a></li>
            <li>
                <a href="/experiencia/ansiedade/">Psicólogo para Ansiedade</a>
            </li>
            <li>
                <a href="/experiencia/depressao/">Psicólogo para Depressão</a>
            </li>
            <li>
                <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Consultório em Jardim da Penha, Vitória</a>
            </li>
        </ul>
    </div>
</Section>

<Section variant="white" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Perguntas Frequentes <b>sobre Burnout</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2>Quando fizer sentido, <b>o primeiro passo pode ser <span class="sub">simples</span></b></h2>
        <p>
            Basta me escrever. Combinamos o horário e o formato, presencial em Vitória ou online.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.default)}
            variant="secondary"
        >
            Falar no WhatsApp
        </Button>
    </div>
</Section>
