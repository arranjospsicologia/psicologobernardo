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
            question: "Quem pode participar das rodas de conversa?",
            answer: "Cada grupo tem um público-alvo. A Roda Entre Homens é aberta a qualquer homem adulto. Já a Roda Desafios da Profissão Psi é exclusiva para psicólogos que buscam diálogo sobre a prática clínica na ACP.",
        },
        {
            question: "Como funcionam os encontros online?",
            answer: "Os encontros acontecem por videochamada privada. O link é enviado previamente aos inscritos. Prezamos pelo sigilo absoluto: o que é dito no grupo, permanece no grupo.",
        },
        {
            question: "Preciso falar obrigatoriamente durante o encontro?",
            answer: "Não. Respeitamos o tempo de cada um. Você pode participar apenas para ouvir e se reconhecer na fala dos outros. A participação ativa acontece quando você se sente seguro para isso.",
        },
        {
            question: "Há custo para participação?",
            answer: "Sim, os grupos possuem um investimento para manutenção do espaço e facilitação. Os valores variam conforme o projeto. Entre em contato para saber sobre a próxima turma.",
        },
    ];

    const serviceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/grupos-e-rodas/#webpage",
                url: "https://psicologobernardo.com.br/servicos/grupos-e-rodas/",
                name: "Grupos e Rodas de Conversa em Vitória e Online",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": "https://psicologobernardo.com.br/servicos/grupos-e-rodas/#service",
                },
            },
            {
                "@type": "Service",
                "@id": "https://psicologobernardo.com.br/servicos/grupos-e-rodas/#service",
                serviceType: "Grupos Terapêuticos e Rodas de Conversa",
                name: "Grupos e Rodas de Conversa",
                description:
                    "Espaços coletivos de partilha e diálogo baseados na Abordagem Centrada na Pessoa. Inclui Roda Entre Homens e grupos para psicólogos.",
                provider: {
                    "@id": schemaIds.organization,
                },
                areaServed: [
                    vitoriaCity,
                    {
                        "@type": "Country",
                        name: "Brasil",
                    },
                ],
            },
            {
                "@type": "FAQPage",
                "@id": "https://psicologobernardo.com.br/servicos/grupos-e-rodas/#faq",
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
    title="Grupos e Rodas de Conversa | Partilha e Diálogo em Vitória e Online"
    description="Espaços coletivos de escuta e acolhimento pela Abordagem Centrada na Pessoa. Roda Entre Homens e grupos para profissionais de psicologia. Participe."
    canonical="https://psicologobernardo.com.br/servicos/grupos-e-rodas/"
    jsonLd={serviceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Grupos e Rodas" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Grupos e Rodas</b> de Conversa</h1>
            <p>
                Espaços coletivos de partilha, escuta e diálogo onde cada história 
                encontra um lugar de acolhimento e ressonância.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl("Olá, gostaria de saber mais informações sobre as próximas Rodas de Conversa e Grupos.")}
                    variant="primary"
                >
                    Quero saber mais
                </Button>
                <Button href="/servicos/psicoterapia-individual/" variant="outline">
                    Ver terapia individual
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="grupos"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Pufes e uma planta em uma parede clara do consultório"
            width={1800}
            height={1500}
            prioridade
        />
    </div>
</section>

<!-- TrustPanel -->
<Section variant="white">
    <TrustPanel
        refundable={false}
        title="O poder de não estar sozinho"
        intro="Participar de um grupo é descobrir que suas dores e desafios encontram eco em outras pessoas. Um espaço seguro para ser quem você é."
        primaryHref={buildWhatsAppUrl("Olá, gostaria de saber quando será o próximo encontro de grupo.")}
        primaryLabel="Consultar próximas datas"
        secondaryHref="/sobre/"
        secondaryLabel="Como eu facilito grupos"
    />
</Section>

<!-- Content -->
<Section variant="white">
    <article class="conversa">
        <!-- Answer Box -->
        <div class="answer-box">
            <p>
                Os grupos e rodas de conversa são espaços de escuta coletiva baseados na Abordagem Centrada na Pessoa. 
                Diferente da terapia individual, aqui o foco é a partilha de experiências entre pares, criando 
                pertencimento e novas perspectivas. Atualmente, os encontros acontecem principalmente no formato 
                <strong>online</strong>, com edições presenciais eventuais em <strong>Vitória - ES</strong>.
            </p>
        </div>

        <!-- Decision Grid -->
        <div class="colunas">
            <article>
                <h3>Roda Entre Homens</h3>
                <p>Diálogo sobre masculinidades, saúde mental e os desafios de ser homem na atualidade.</p>
            </article>
            <article>
                <h3>Desafios da Profissão Psi-ACP</h3>
                <p>Espaço para psicólogos discutirem a prática clínica, ética e os desafios do cotidiano profissional.</p>
            </article>
            <article>
                <h3>Escuta Coletiva</h3>
                <p>Oportunidade de se reconhecer na história do outro e desenvolver empatia mútua.</p>
            </article>
        </div>

        <h2>O que são grupos e rodas de conversa?</h2>
        <p>
            São espaços de partilha, criados para que cada pessoa possa se
            reconhecer em outras experiências. São encontros onde o acolhimento,
            o diálogo e a escuta autêntica criam um ambiente de segurança e
            confiança total.
        </p>
        <p>
            Diferente de uma palestra ou aula, nos grupos não há uma hierarquia rígida. Eu atuo como 
            facilitador, garantindo que o espaço seja seguro para que todos possam se expressar. Entre os 
            projetos ativos estão a <strong>Roda de Conversa Entre Homens</strong> e o grupo 
            <strong>Desafios da Profissão</strong>.
        </p>

        <h2>O que o encontro em grupo pode abrir</h2>
        <p>
            No grupo, a relação com os outros participantes também faz parte da experiência.
            Cada pessoa vive isso de um jeito, e estas são algumas possibilidades:
        </p>
        <ul>
            <li>
                <strong>Reconhecimento:</strong> perceber que outras pessoas vivem dilemas parecidos com os seus
            </li>
            <li>
                <strong>Pertencimento:</strong> fazer parte de uma conversa em que há lugar para você
            </li>
            <li>
                <strong>Troca de perspectivas:</strong> ouvir como outras pessoas lidam com o que vivem
            </li>
            <li>
                <strong>Relação:</strong> experimentar outras formas de se aproximar, falar de si e escutar
            </li>
        </ul>

        <!-- Mid-CTA -->
        <div class="mid-cta-box">
            <h3>"Dá um pouco de vergonha de falar em grupo..."</h3>
            <p>
                Isso é perfeitamente normal. Nas rodas, ninguém é obrigado a falar. Você pode
                ficar em silêncio e acompanhar a conversa até se sentir à vontade.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl("Olá, tenho interesse nos grupos mas gostaria de entender melhor como funcionam.")}
                    variant="primary"
                >
                    Tirar dúvidas no WhatsApp
                </Button>
            </div>
        </div>

        <h2>Projetos Ativos</h2>
        <div class="colunas">
            <div>
                <h3>Roda Entre Homens</h3>
                <p>
                    Espaço para homens compartilharem vivências sobre masculinidade,
                    saúde mental, relacionamentos e paternidade. Encontros mensais.
                </p>
                <Button
                    href="https://encontroacp.com.br/entrehomens/"
                    variant="outline"
                    target="_blank"
                >
                    Ver detalhes do projeto
                </Button>
            </div>
            <div>
                <h3>Desafios da Profissão Psi-ACP</h3>
                <p>
                    Para psicólogos discutirem as questões burocráticas, éticas e 
                    existenciais da clínica. Foco em profissionais da ACP.
                </p>
                <Button
                    href="https://arranjospsicologia.com.br"
                    variant="outline"
                    target="_blank"
                >
                    Conhecer a rede Arranjos
                </Button>
            </div>
        </div>
    </article>
</Section>

<!-- Related Links -->
<Section variant="white">
    <div class="related-links duas">
        <h3>Você também pode se interessar por</h3>
        <ul>
            <li>
                <a href="/servicos/psicoterapia-individual/"
                    >Psicoterapia Individual em Vitória</a
                >
            </li>
            <li>
                <a href="/servicos/terapia-online/"
                    >Terapia Online</a
                >
            </li>
            <li>
                <a href="/servicos/supervisao-profissional/"
                    >Supervisão para Psicólogos</a
                >
            </li>
            <li>
                <a href="/sobre/">Minha trajetória como facilitador</a>
            </li>
        </ul>
    </div>
</Section>

<!-- FAQ -->
<Section variant="beige" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Dúvidas frequentes <b>sobre grupos</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>Quer participar de um <b class="sub">espaço coletivo</b> de escuta?</h2>
        <p>Clique abaixo para saber das próximas datas e como se inscrever.</p>
        <Button
            href={buildWhatsAppUrl("Olá, gostaria de saber mais sobre as datas dos próximos grupos e rodas.")}
            variant="secondary"
        >
            Consultar Próximas Datas
        </Button>
    </div>
</Section>
