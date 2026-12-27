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
            question: "Quando é necessário um laudo psicológico?",
            answer: "Os laudos são exigidos por planos de saúde e equipes médicas para garantir que o paciente compreende as implicações de procedimentos irreversíveis ou de grande impacto, como cirurgias bariátricas, vasectomias e laqueaduras.",
        },
        {
            question: "Qual o prazo para a entrega do documento?",
            answer: "O prazo médio é de 5 a 10 dias úteis após a última sessão de avaliação. Esse tempo é necessário para a análise técnica dos dados colhidos e a redação cuidadosa do documento conforme as normas do CFP.",
        },
        {
            question: "A avaliação pode ser feita online?",
            answer: "Não. Por exigência ética para a emissão deste tipo de laudo, a avaliação deve ser realizada presencialmente no consultório em Vitória/ES, garantindo a profundidade necessária da escuta e o rigor do processo clínico.",
        },
        {
            question: "Como funciona o pagamento da avaliação?",
            answer: "O valor refere-se ao processo completo de avaliação (entrevistas + testes + elaboração do laudo). O pagamento pode ser feito via PIX, dinheiro ou cartão, conforme combinado no agendamento.",
        },
    ];

    const serviceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/laudos-psicologicos/#webpage",
                url: "https://psicologobernardo.com.br/servicos/laudos-psicologicos/",
                name: "Laudos Psicológicos e Avaliações em Vitória ES",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": "https://psicologobernardo.com.br/servicos/laudos-psicologicos/#service",
                },
            },
            {
                "@type": "Service",
                "@id": "https://psicologobernardo.com.br/servicos/laudos-psicologicos/#service",
                serviceType: "Avaliação Psicológica",
                name: "Laudos e Avaliações Psicológicas",
                description:
                    "Avaliação psicológica ética para cirurgia bariátrica, vasectomia, laqueadura e outros procedimentos. Atendimento presencial em Vitória.",
                provider: {
                    "@id": schemaIds.organization,
                },
                areaServed: vitoriaCity,
            },
            {
                "@type": "FAQPage",
                "@id": "https://psicologobernardo.com.br/servicos/laudos-psicologicos/#faq",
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
    title="Laudos Psicológicos em Vitória | Avaliações Éticas e Seguras"
    description="Emissão de laudos psicológicos para cirurgia bariátrica, vasectomia e laqueadura. Avaliação técnica e ética conduzida por psicólogo em Vitória - ES."
    canonical="https://psicologobernardo.com.br/servicos/laudos-psicologicos/"
    jsonLd={serviceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Laudos Psicológicos" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Laudos Psicológicos</b> e Avaliações</h1>
            <p>
                Avaliação técnica fundamentada na ética profissional para 
                cirurgias e procedimentos específicos, com foco na sua segurança.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl("Olá, gostaria de agendar uma avaliação para emissão de laudo psicológico.")}
                    variant="primary"
                >
                    Agendar Avaliação
                </Button>
                <Button href="/agendar/" variant="outline">
                    Ver horários disponíveis
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="laudos"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Móvel do consultório com porta-retrato, vaso e livro, ao lado da poltrona"
            width={1800}
            height={1507}
            prioridade
        />
    </div>
</section>

<!-- TrustPanel -->
<Section variant="white">
    <TrustPanel
        refundable={false}
        title="Documentos oficiais com rigor ético"
        intro="Todo laudo psicológico é um documento sério. Minha prática segue rigorosamente as resoluções do CFP, garantindo um processo transparente para você e para sua equipe médica."
        primaryHref={buildWhatsAppUrl("Olá, preciso de um laudo e gostaria de tirar uma dúvida técnica.")}
        primaryLabel="Tirar dúvida técnica"
        secondaryHref="/servicos/psicoterapia-individual/"
        secondaryLabel="Sou de fora de Vitória"
    />
</Section>

<!-- Content -->
<Section variant="white">
    <article class="conversa">
        <!-- Answer Box -->
        <div class="answer-box">
            <p>
                O laudo psicológico é um documento resultante de um processo de avaliação técnica e clínica. Em meu consultório 
                em Vitória, realizo avaliações para <strong>cirurgia bariátrica, vasectomia e laqueadura</strong>. 
                O atendimento é exclusivamente <strong>presencial</strong>, garantindo a profundidade necessária para a 
                condução ética de cada caso.
            </p>
        </div>

        <!-- Decision Grid -->
        <div class="colunas">
            <article>
                <h3>Cirurgias e Planos</h3>
                <p>Avaliações completas para liberação de procedimentos conforme as exigências médicas atuais.</p>
            </article>
            <article>
                <h3>Rigor Clínico</h3>
                <p>Uso de entrevistas clínicas detalhadas e escuta qualificada para fundamentar um laudo robusto.</p>
            </article>
            <article>
                <h3>Agilidade Ética</h3>
                <p>Prazos claros e entrega direta ao paciente, respeitando o tempo de análise técnica necessária.</p>
            </article>
        </div>

        <h2>O que são laudos psicológicos?</h2>
        <p>
            Os laudos psicológicos são documentos técnicos que atestam a condição emocional de uma pessoa frente 
            a um momento de vida ou procedimento específico. São usados em situações como bariátrica, vasectomia 
            ou laqueadura, servindo como suporte tanto para o paciente quanto para o médico responsável.
        </p>
        <p>
            Cada avaliação é conduzida com base na <strong>escuta empática</strong>, respeitando o seu contexto e 
            singularidade. Não se trata de uma "prova", mas de uma compreensão clínica segura sobre a sua prontidão 
            para o que virá.
        </p>

        <!-- Mid-CTA -->
        <div class="mid-cta-box">
            <h3>"Preciso do laudo com certa urgência, é possível?"</h3>
            <p>
                Muitas vezes o processo médico já está avançado. Entre em contato para verificarmos a 
                disponibilidade de agenda imediata para a primeira entrevista em Jardim da Penha.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl("Olá, gostaria de saber a disponibilidade de agenda para um laudo urgente.")}
                    variant="primary"
                >
                    Consultar Disponibilidade
                </Button>
            </div>
        </div>

        <h2>Principais Avaliações Realizadas</h2>
        <div class="colunas">
            <div>
                <h3>Cirurgia Bariátrica</h3>
                <ul>
                    <li>Motivação e metas realistas</li>
                    <li>Relação com a autoimagem</li>
                    <li>Rede de apoio pós-cirúrgica</li>
                    <li>Estabilidade emocional</li>
                </ul>
            </div>
            <div>
                <h3>Vasectomia</h3>
                <ul>
                    <li>Decisão consciente e autônoma</li>
                    <li>Reflexão sobre o novo ciclo</li>
                    <li>Histórico familiar e pessoal</li>
                    <li>Clareza sobre o procedimento</li>
                </ul>
            </div>
            <div>
                <h3>Laqueadura</h3>
                <ul>
                    <li>Autonomia reprodutiva</li>
                    <li>Respaldo legal e ético</li>
                    <li>Momento de vida e projetos</li>
                    <li>Segurança na decisão</li>
                </ul>
            </div>
        </div>
    </article>
</Section>

<!-- Process -->
<Section variant="white">
    <div class="conversa">
        <h2>Como funciona o processo de avaliação?</h2>
        <p>
            O processo é dividido em etapas claras para que você saiba exatamente o que esperar de cada fase 
            até a entrega do documento final:
        </p>
        <div class="colunas">
            <div>
                <span class="numero">01</span>
                <h3>Entrevista Inicial</h3>
                <p>Conversa para entender o histórico e o motivo da solicitação.</p>
            </div>
            <div>
                <span class="numero">02</span>
                <h3>Escuta Qualificada</h3>
                <p>Sessão dedicada ao aprofundamento clínico sobre o momento e a decisão do paciente.</p>
            </div>
            <div>
                <span class="numero">03</span>
                <h3>Fundamentação Técnica</h3>
                <p>Momento em que cruzo os dados clínicos para redigir o documento oficial.</p>
            </div>
            <div>
                <span class="numero">04</span>
                <h3>Devolutiva</h3>
                <p>Entrega do laudo com as devidas explicações e orientações.</p>
            </div>
        </div>
    </div>
</Section>

<!-- Related Links -->
<Section variant="white">
    <div class="related-links duas">
        <h3>Você também pode ter interesse em</h3>
        <ul>
            <li>
                <a href="/servicos/psicoterapia-individual/"
                    >Psicoterapia Individual em Vitória</a
                >
            </li>
            <li>
                <a href="/servicos/grupos-e-rodas/"
                    >Rodas de Conversa (ACP)</a
                >
            </li>
            <li>
                <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/"
                    >Consultório em Jardim da Penha</a
                >
            </li>
            <li>
                <a href="/sobre/">Minhas qualificações éticas</a>
            </li>
        </ul>
    </div>
</Section>

<!-- FAQ -->
<Section variant="beige" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Dúvidas comuns sobre <b>Avaliação Psicológica</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>Precisa de um laudo <b class="sub">fundamentado e ético?</b></h2>
        <p>Agende sua primeira sessão de avaliação presencial em Jardim da Penha.</p>
        <Button
            href={buildWhatsAppUrl("Olá, gostaria de agendar uma avaliação para emissão de laudo psicológico.")}
            variant="secondary"
        >
            Agendar Agora
        </Button>
    </div>
</Section>
