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
            question: "Como sei se preciso de ajuda profissional?",
            answer: "Se os sinais de tristeza, desânimo ou perda de interesse persistem por semanas e afetam sua vida cotidiana, é um sinal de que buscar ajuda pode fazer sentido. Não é preciso esperar que as coisas fiquem muito difíceis para procurar um espaço de escuta.",
        },
        {
            question: "A terapia substitui a medicação?",
            answer: "A psicoterapia e a medicação são caminhos complementares. Em muitos casos, os dois recursos se somam de forma significativa. Dependendo da intensidade do que você sente, pode ser indicado também o acompanhamento com um psiquiatra.",
        },
        {
            question: "Quanto tempo leva para melhorar?",
            answer: "Cada pessoa é única, e o tempo do processo varia. Algumas pessoas percebem mudanças ao longo das primeiras semanas, enquanto outras precisam de mais tempo. O importante é respeitar seu ritmo e saber que o processo terapêutico é uma construção gradual.",
        },
        {
            question: "Posso fazer o atendimento online?",
            answer: "Sim! O atendimento online é regulamentado pelo Conselho Federal de Psicologia e é uma opção para quem tem dificuldade de deslocamento ou prefere ser atendido em casa.",
        },
    ];

    let depressionSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/experiencia/depressao/#webpage",
                url: "https://psicologobernardo.com.br/experiencia/depressao/",
                name: "Psicólogo para Depressão em Vitória ES – Acolhimento e Escuta",
                inLanguage: "pt-BR",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                mainEntity: {
                    "@id": "https://psicologobernardo.com.br/experiencia/depressao/#article",
                },
            },
            {
                "@type": "Article",
                "@id": "https://psicologobernardo.com.br/experiencia/depressao/#article",
                headline: "Psicólogo para Depressão em Vitória ES – Acolhimento e Escuta",
                name: "Psicólogo para Depressão em Vitória ES – Acolhimento e Escuta",
                datePublished: "2025-12-16",
                dateModified: "2026-12-22",
                description:
                    "Psicólogo para depressão em Vitória ES. Acolhimento humanizado com a Abordagem Centrada na Pessoa. Atendimento presencial em Jardim da Penha e online.",
                author: {
                    "@id": schemaIds.person,
                },
                publisher: {
                    "@id": schemaIds.organization,
                },
                image: {
                    "@type": "ImageObject",
                    url: "https://psicologobernardo.com.br/images/experiencia/depressao-350.avif",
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
                "@id": "https://psicologobernardo.com.br/experiencia/depressao/#faq",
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
    title="Psicólogo para Depressão em Vitória ES – Acolhimento e Escuta"
    description="Psicólogo para depressão em Vitória ES. Acolhimento humanizado com a Abordagem Centrada na Pessoa. Atendimento presencial em Jardim da Penha e online."
    canonical="https://psicologobernardo.com.br/experiencia/depressao/"
    jsonLd={depressionSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Experiência", href: "/experiencia/" },
        { name: "Depressão" },
    ]}
/>

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1>Psicólogo para <b>Depressão</b> em Vitória ES</h1>
            <p>
                Psicoterapia em <strong>Jardim da Penha, Vitória ES</strong>. Um
                espaço seguro para atravessar momentos de tristeza profunda e falta
                de sentido.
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
            nome="depressao"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Luz da janela atravessando a cortina do consultório, com uma planta na parede"
            width={1800}
            height={1500}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <article class="conversa">
        <div class="answer-box">
            <p>Se você busca um psicólogo para depressão em Vitória, o atendimento acontece em consultório em Jardim da Penha, presencial, e também online. A Abordagem Centrada na Pessoa oferece um espaço de escuta genuína — sem julgamentos, sem pressa. A tristeza persistente merece atenção. Basta me escrever pelo WhatsApp. Combinamos o horário e o formato, e conversamos com calma na primeira sessão.</p>
        </div>
        <h2>Você está passando por um momento difícil?</h2>
        <p>
            Sentir-se triste às vezes é normal. Faz parte da vida. Mas quando a
            tristeza se torna persistente, quando as coisas que antes traziam
            alegria perdem o sentido, quando levantar da cama se torna um
            esforço enorme, pode ser sinal de que algo precisa de atenção.
        </p>
        <p>
            A depressão é mais do que tristeza passageira. Ela afeta como você
            se sente, como pensa e como age. Se você se identifica com isso,
            quero que saiba:
            <strong>você não está sozinho</strong>. E existe ajuda.
        </p>

        <h2>Sinais que merecem atenção</h2>
        <ul>
            <li>
                <strong>Tristeza persistente</strong> — sensação de vazio que não
                passa
            </li>
            <li>
                <strong>Perda de interesse</strong> — dificuldade em sentir prazer
                nas coisas que antes gostava
            </li>
            <li>
                <strong>Cansaço extremo</strong> — falta de energia mesmo para atividades
                simples
            </li>
            <li>
                <strong>Alterações no sono</strong> — dormir demais ou ter insônia
            </li>
            <li>
                <strong>Mudanças no apetite</strong> — comer muito ou perder a fome
            </li>
            <li>
                <strong>Dificuldade de concentração</strong> — mente nublada, esquecimentos
            </li>
            <li>
                <strong>Isolamento social</strong> — evitar pessoas e situações
            </li>
            <li>
                <strong>Pensamentos negativos</strong> — autocrítica excessiva, sensação
                de inutilidade
            </li>
            <li>
                <strong>Falta de esperança</strong> — sentir que nada vai melhorar
            </li>
        </ul>
        <div class="aviso">
            <p>
                Se você está pensando em morrer ou em se machucar, ligue agora para o
                <strong>CVV, <a href="tel:188">188</a></strong>, gratuito e 24 horas. Em emergência,
                ligue para o <strong>SAMU, <a href="tel:192">192</a></strong>.
            </p>
        </div>

        <h2>Como a psicoterapia pode ajudar?</h2>
        <p>
            Na <strong>Abordagem Centrada na Pessoa</strong>, eu ofereço um
            espaço de escuta genuína e acolhimento. Não há julgamentos. Não há
            pressa. O processo terapêutico acontece no seu ritmo.
        </p>
        <p>A terapia pode ajudar você a:</p>
        <ul>
            <li>
                <strong>Compreender</strong> o que está por trás dos sentimentos
                de tristeza e desânimo
            </li>
            <li>
                <strong>Expressar</strong> emoções que talvez você tenha guardado
                por muito tempo
            </li>
            <li>
                <strong>Reconectar-se</strong> consigo mesmo e com o que tem significado
                para você
            </li>
            <li>
                <strong>Desenvolver</strong> recursos internos para lidar com os
                desafios
            </li>
            <li>
                <strong>Encontrar</strong> caminhos que façam sentido para você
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
                <a href="/experiencia/burnout/">Psicólogo para Burnout</a>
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
        <h2>Perguntas Frequentes sobre <b>Depressão e Psicoterapia</b></h2>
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
