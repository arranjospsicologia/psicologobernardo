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
            question: "Como a terapia pode melhorar minha autoestima?",
            answer: "A terapia oferece um espaço de aceitação incondicional onde você pode explorar suas experiências, reconhecer padrões de autocrítica e desenvolver uma relação mais compassiva consigo mesmo. Na Abordagem Centrada na Pessoa, a qualidade da relação terapêutica é central para esse processo.",
        },
        {
            question: "Quanto tempo leva para melhorar a autoestima?",
            answer: "Não existe um prazo fixo, pois cada pessoa tem seu próprio ritmo. Algumas pessoas começam a perceber mudanças ao longo das primeiras semanas, enquanto outras se beneficiam de um processo mais longo. O importante é respeitar seu tempo e suas necessidades.",
        },
        {
            question: "A autoestima pode mudar com o tempo?",
            answer: "Sim. A autoestima não é fixa — ela faz parte da forma como você se relaciona consigo mesmo, e essa relação pode ser trabalhada. Com o processo terapêutico, é possível desenvolver uma autoestima mais saudável, baseada em aceitação, autocompaixão e autenticidade.",
        },
        {
            question: "Posso fazer terapia para autoestima online?",
            answer: "Sim! O atendimento online é autorizado pelo Conselho Federal de Psicologia e mantém a mesma qualidade do atendimento presencial. É uma ótima opção para quem prefere o conforto de casa ou tem dificuldade de deslocamento.",
        },
    ];

    let experienceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/experiencia/autoestima/#webpage",
                url: "https://psicologobernardo.com.br/experiencia/autoestima/",
                name: "Psicólogo para Autoestima em Vitória ES – Acolhimento e Autoconhecimento",
                inLanguage: "pt-BR",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                mainEntity: {
                    "@id": "https://psicologobernardo.com.br/experiencia/autoestima/#article",
                },
            },
            {
                "@type": "Article",
                "@id": "https://psicologobernardo.com.br/experiencia/autoestima/#article",
                headline: "Psicólogo para Autoestima em Vitória ES – Acolhimento e Autoconhecimento",
                name: "Psicólogo para Autoestima em Vitória ES – Acolhimento e Autoconhecimento",
                datePublished: "2025-12-16",
                dateModified: "2026-12-22",
                description:
                    "Psicólogo para autoestima em Vitória ES. Acolhimento humanizado com a Abordagem Centrada na Pessoa. Atendimento presencial em Jardim da Penha e online.",
                author: {
                    "@id": schemaIds.person,
                },
                publisher: {
                    "@id": schemaIds.organization,
                },
                image: {
                    "@type": "ImageObject",
                    url: "https://psicologobernardo.com.br/images/experiencia/autoestima-350.avif",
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
                "@id": "https://psicologobernardo.com.br/experiencia/autoestima/#faq",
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
    title="Psicólogo para Autoestima em Vitória ES – Acolhimento e Autoconhecimento"
    description="Psicólogo para autoestima em Vitória ES. Acolhimento humanizado com a Abordagem Centrada na Pessoa. Atendimento presencial em Jardim da Penha e online."
    canonical="https://psicologobernardo.com.br/experiencia/autoestima/"
    jsonLd={experienceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Experiência", href: "/experiencia/" },
        { name: "Autoestima" },
    ]}
/>

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1>Psicólogo para <b>Autoestima</b> em Vitória ES</h1>
            <p>
                Acolhimento humanizado em <strong
                    >Jardim da Penha, Vitória ES</strong
                >, para quem busca uma relação mais gentil consigo mesmo.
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
            nome="autoestima"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Prateleiras do consultório com esculturas, um quadro e vasos"
            width={1800}
            height={1497}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <article class="conversa">
        <div class="answer-box">
            <p>Se você busca trabalhar autoestima com um psicólogo em Vitória, o atendimento acontece em consultório em Jardim da Penha, presencial, e também online. A Abordagem Centrada na Pessoa cria um espaço de aceitação incondicional — onde você pode explorar sua relação consigo mesmo, sem julgamentos. Basta me escrever pelo WhatsApp. Combinamos o horário e o formato, e conversamos com calma na primeira sessão.</p>
        </div>
        <h2>O que é autoestima, afinal?</h2>
        <p>
            A autoestima é a forma como você se vê, se valoriza e se relaciona
            consigo mesmo. Ela influencia diretamente suas escolhas, seus
            relacionamentos e sua qualidade de vida. Quando a autoestima está
            baixa, é comum sentir que você não é suficiente, que não merece
            coisas boas ou que precisa se esforçar demais para ser aceito.
        </p>
        <p>
            Se você convive com <strong>autocrítica constante</strong>,
            <strong>dificuldade em aceitar elogios</strong>,
            <strong>medo de ser rejeitado</strong>,
            <strong>comparação excessiva com os outros</strong> ou
            <strong>sensação de inadequação</strong>, saiba que você não está
            sozinho. E que existe um caminho possível para uma relação mais
            gentil consigo mesmo.
        </p>

        <h2>Como a psicoterapia ajuda a autoestima?</h2>
        <p>
            Na <strong>Abordagem Centrada na Pessoa</strong> (ACP), desenvolvida
            por Carl Rogers, o foco está em criar um ambiente de aceitação incondicional.
            Isso significa que você terá um espaço onde pode ser você mesmo, sem
            julgamentos.
        </p>
        <p>No processo terapêutico, você pode:</p>
        <ul>
            <li>
                <strong>Reconhecer padrões de autocrítica</strong> e entender de
                onde eles vêm
            </li>
            <li>
                <strong>Desenvolver autocompaixão</strong>, tratando a si mesmo
                com mais gentileza
            </li>
            <li>
                <strong>Identificar suas qualidades e valores</strong>,
                reconhecendo seu próprio valor
            </li>
            <li>
                <strong>Aprender a estabelecer limites</strong> e priorizar suas
                necessidades
            </li>
            <li>
                <strong>Fortalecer sua autenticidade</strong>, sendo mais você
                mesmo nas relações
            </li>
            <li>
                <strong>Reduzir a necessidade de aprovação externa</strong>,
                confiando mais em si
            </li>
        </ul>

        <h2>Sinais de que a autoestima pode precisar de atenção</h2>
        <ul>
            <li>
                Autocrítica excessiva ou pensamentos negativos sobre si mesmo
            </li>
            <li>
                Dificuldade em aceitar elogios ou reconhecer suas conquistas
            </li>
            <li>Medo constante de ser rejeitado ou não ser aceito</li>
            <li>Comparação frequente com outras pessoas</li>
            <li>Dificuldade em dizer "não" ou estabelecer limites</li>
            <li>Sensação de que precisa se esforçar demais para ser amado</li>
            <li>Evitar desafios por medo de falhar</li>
            <li>
                Relacionamentos em que você se sente inferior ou desvalorizado
            </li>
        </ul>

        <h2>Por que escolher a Abordagem Centrada na Pessoa?</h2>
        <p>A ACP pode fazer sentido para questões de autoestima porque:</p>
        <ul>
            <li>
                Oferece aceitação incondicional, ajudando você a se aceitar como
                é
            </li>
            <li>Respeita seu ritmo e suas escolhas, sem imposições</li>
            <li>
                Foca na relação terapêutica como parte central do processo
            </li>
            <li>Promove o autoconhecimento e a autenticidade</li>
            <li>Valoriza suas experiências e sentimentos sem julgamentos</li>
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
        <h2>Perguntas Frequentes sobre <b>Autoestima e Psicoterapia</b></h2>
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
