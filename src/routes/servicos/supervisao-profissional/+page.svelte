<script lang="ts">
    import { entityNodes, vitoriaCity } from "$lib/seo/entities";
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        TrustPanel,
        buildWhatsAppUrl,
        schemaIds,
        Faq,
        Foto,
    } from "$lib";

    const faqItems = [
        {
            question: "A supervisão é apenas para psicólogos?",
            answer: "A supervisão clínica é voltada para psicólogos formados ou estudantes de psicologia em estágio clínico. É um espaço de suporte para quem já está ou está prestes a iniciar a prática de atendimento.",
        },
        {
            question: "Como funciona a supervisão em grupo?",
            answer: "Os grupos são reduzidos (máximo 6 pessoas) para garantir que todos tenham espaço de fala. A troca entre pares enriquece muito a percepção de diferentes manejos dentro da ACP.",
        },
        {
            question: "A frequência deve ser semanal ou quinzenal?",
            answer: "Depende da sua demanda clínica. Para quem está começando, a frequência semanal costuma oferecer mais segurança. Para profissionais mais experientes, encontros quinzenais podem ser suficientes.",
        },
        {
            question: "Trabalhamos apenas casos clínicos ou também o 'ser terapeuta'?",
            answer: "Na ACP, não separamos a técnica da pessoa. Trabalhamos os casos, mas olhamos atentamente para como você se sente no encontro com o cliente e como sua pessoa influencia o processo.",
        },
    ];

    const serviceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/supervisao-profissional/#webpage",
                url: "https://psicologobernardo.com.br/servicos/supervisao-profissional/",
                name: "Supervisão Profissional em ACP em Vitória e Online",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": "https://psicologobernardo.com.br/servicos/supervisao-profissional/#service",
                },
            },
            {
                "@type": "Service",
                "@id": "https://psicologobernardo.com.br/servicos/supervisao-profissional/#service",
                serviceType: "Supervisão Clínica",
                name: "Supervisão em Abordagem Centrada na Pessoa",
                description:
                    "Suporte clínico e desenvolvimento de identidade profissional para psicólogos e estudantes de psicologia na ACP.",
                provider: {
                    "@id": schemaIds.organization,
                },
                areaServed: [
                    vitoriaCity,
                    { "@type": "Country", name: "Brasil" }
                ],
            },
            {
                "@type": "FAQPage",
                "@id": "https://psicologobernardo.com.br/servicos/supervisao-profissional/#faq",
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
    title="Supervisão Profissional em ACP | Vitória e Online"
    description="Reflexão sobre a prática clínica para psicólogos e estudantes. Espaço de cuidado e desenvolvimento de identidade na Abordagem Centrada na Pessoa."
    canonical="https://psicologobernardo.com.br/servicos/supervisao-profissional/"
    jsonLd={serviceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Supervisão Profissional" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Supervisão Profissional</b> em ACP</h1>
            <p>
                Cuidado com quem cuida. Um espaço seguro para refletir sobre sua clínica, 
                seus desafios e o desenvolvimento da sua identidade como terapeuta.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl("Olá Bernardo, gostaria de informações sobre supervisão clínica (individual ou grupo).")}
                    variant="primary"
                >
                    Agendar Supervisão
                </Button>
                <Button href="/servicos/grupos-e-rodas/" variant="outline">
                    Ver grupos de conversa
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="supervisao"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Mesa de apoio e poltrona do psicólogo, vistas de cima"
            width={1800}
            height={1499}
            prioridade
        />
    </div>
</section>

<!-- TrustPanel -->
<Section variant="white">
    <TrustPanel
        refundable={false}
        title="O suporte que sua clínica precisa"
        intro="Como facilitador na rede Arranjos Psicologia, auxilio outros profissionais a encontrarem sua própria voz dentro da ACP, com ética e segurança."
        primaryHref={buildWhatsAppUrl("Olá, gostaria de saber sobre valores e horários para supervisão.")}
        primaryLabel="Consultar horários"
        secondaryHref="https://arranjospsicologia.com.br"
        secondaryLabel="Conhecer a Arranjos"
    />
</Section>

<!-- Content -->
<Section variant="white">
    <article class="conversa">
        <!-- Answer Box -->
        <div class="answer-box">
            <p>
                A supervisão profissional é o tripé fundamental (junto com a terapia pessoal e o estudo teórico) 
                para uma prática clínica ética e segura. Ofereço supervisão <strong>individual</strong> e em 
                <strong>grupo</strong>, atendendo presencialmente em <strong>Vitória (ES)</strong> e no formato 
                <strong>online</strong> para psicólogos de todo o Brasil.
            </p>
        </div>

        <!-- Decision Grid -->
        <div class="colunas">
            <article>
                <h3>Identidade Profissional</h3>
                <p>Descubra seu estilo de ser terapeuta, para além das técnicas, focando na sua autenticidade.</p>
            </article>
            <article>
                <h3>Manejo Clínico ACP</h3>
                <p>Aprofundamento na escuta empática, aceitação incondicional e congruência nos casos reais.</p>
            </article>
            <article>
                <h3>Ética e Suporte</h3>
                <p>Espaço para acolher as dúvidas e angústias que a prática clínica desperta no profissional.</p>
            </article>
        </div>

        <h2>Para quem é a supervisão?</h2>
        <p>
            A supervisão é voltada tanto para <strong>psicólogos recém-formados</strong>, que sentem a insegurança 
            natural do início da carreira, quanto para <strong>profissionais experientes</strong> que desejam 
            um olhar externo e acolhedor sobre seus atendimentos. Tambem é aberta a estudantes que já 
            iniciaram seus estágios clínicos.
        </p>

        <!-- Mid-CTA -->
        <div class="mid-cta-box">
            <h3>"Sinto que travei com um cliente específico..."</h3>
            <p>
                Isso acontece com todos nós. A supervisão não serve para apontar falhas, mas para 
                criar recursos internos que destravem o processo terapêutico através da relação.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl("Olá Bernardo, gostaria de marcar uma supervisão pontual para um caso específico.")}
                    variant="primary"
                >
                    Falar sobre um caso
                </Button>
            </div>
        </div>

        <h2>Temas comuns na supervisão</h2>
        <div class="colunas">
            <div>
                <h3>Presença e Autenticidade</h3>
                <p>Como estar genuinamente presente no encontro terapêutico sem se perder de si.</p>
            </div>
            <div>
                <h3>Empatia na Prática</h3>
                <p>Desenvolvendo a escuta profunda para além da técnica protocolar.</p>
            </div>
            <div>
                <h3>Dilemas Éticos Clínicos</h3>
                <p>Manejo de questões complexas sobre sigilo, limites e postura profissional.</p>
            </div>
            <div>
                <h3>Formação Contínua</h3>
                <p>Reflexões constantes que alimentam sua identidade como terapeuta da ACP.</p>
            </div>
        </div>
    </article>
</Section>

<!-- Related Links -->
<Section variant="white">
    <div class="related-links duas">
        <h3>Conteúdo para profissionais</h3>
        <ul>
            <li>
                <a href="/servicos/grupos-e-rodas/"
                    >Grupo: Desafios da Profissão Psi-ACP</a
                >
            </li>
            <li>
                <a href="https://arranjospsicologia.com.br" target="_blank"
                    >Formação e cursos pela rede Arranjos</a
                >
            </li>
            <li>
                <a href="/servicos/terapia-online/"
                    >Terapia Online</a
                >
            </li>
            <li>
                <a href="/sobre/">Minha trajetória como supervisor</a>
            </li>
        </ul>
    </div>
</Section>

<!-- FAQ -->
<Section variant="beige" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Perguntas frequentes <b>de profissionais</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>Vamos desenvolver <b class="sub">sua clínica</b> juntos?</h2>
        <p>Entre em contato para saber sobre vagas em grupos ou horários individuais.</p>
        <Button
            href={buildWhatsAppUrl("Olá, gostaria de saber mais sobre as vagas para supervisão profissional.")}
            variant="secondary"
        >
            Consultar Vagas
        </Button>
    </div>
</Section>
