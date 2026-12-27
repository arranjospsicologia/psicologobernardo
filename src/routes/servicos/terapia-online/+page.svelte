<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        TrustPanel,
        buildWhatsAppUrl,
        whatsappMessages,
        schemaIds,
        siteProfile,
        Faq,
        Foto,
    } from "$lib";

    const faqItems = [
        {
            question: "Como funciona a terapia online?",
            answer: "O atendimento acontece via videochamada no Google Meet ou Zoom. O processo é idêntico ao presencial: escuta ativa, sigilo e o mesmo rigor ético, mas com a praticidade de ser feito de onde você estiver.",
        },
        {
            question: "O atendimento online é diferente do presencial?",
            answer: "O formato muda, e o cuidado ético é o mesmo. A modalidade é regulamentada pelo Conselho Federal de Psicologia. Algumas pessoas se sentem à vontade por vídeo, outras preferem o consultório. Podemos conversar sobre o que faz mais sentido para você.",
        },
        {
            question: "Quais são os requisitos para a sessão?",
            answer: "Você precisa apenas de um dispositivo com câmera e microfone, uma conexão estável e, o mais importante: um lugar privativo onde você se sinta à vontade para falar sem ser interrompido.",
        },
        {
            question: "Atende brasileiros no exterior?",
            answer: "Sim. Atendo brasileiros residentes em diversos países, ajustando os horários conforme o fuso horário de cada localidade. O pagamento para quem reside fora é facilitado via transferência internacional ou cartões.",
        },
    ];

    const serviceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/terapia-online/#webpage",
                url: "https://psicologobernardo.com.br/servicos/terapia-online/",
                name: "Terapia Online com Psicólogo em Vitória ES",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": schemaIds.serviceOnline,
                },
            },
            {
                "@type": "Service",
                "@id": schemaIds.serviceOnline,
                serviceType: "Psicoterapia Online",
                name: "Terapia Online",
                description:
                    "Psicoterapia online com a mesma qualidade e ética do atendimento presencial. Atendimento para todo o Brasil e brasileiros no exterior.",
                provider: {
                    "@id": schemaIds.organization,
                },
                areaServed: [
                    {
                        "@type": "Country",
                        name: "Brasil",
                    },
                ],
                availableChannel: {
                    "@type": "ServiceChannel",
                    serviceUrl: "https://psicologobernardo.com.br/agendar/",
                    serviceLocation: {
                        "@type": "Place",
                        name: "Consultório Virtual",
                    },
                },
            },
            {
                "@type": "FAQPage",
                "@id": "https://psicologobernardo.com.br/servicos/terapia-online/#faq",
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
    title="Terapia Online | Atendimento para todo o Brasil e Exterior"
    description="Psicoterapia online pela Abordagem Centrada na Pessoa. Mesma qualidade e ética do atendimento presencial, com flexibilidade e segurança. Autorizada pelo CFP."
    canonical="https://psicologobernardo.com.br/servicos/terapia-online/"
    jsonLd={serviceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Terapia Online" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Terapia Online</b> para todo o Brasil e Exterior</h1>
            <p>
                O mesmo acolhimento e ética do atendimento presencial, com
                flexibilidade para se conectar de onde estiver, no seu ritmo.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.online)}
                    variant="primary"
                >
                    Falar no WhatsApp
                </Button>
                <Button href="/servicos/psicoterapia-individual/" variant="outline">
                    Ver terapia individual
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto topo__foto--rosto">
        <Foto
            nome="hero-m"
            larguras={[780, 1170, 1560]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Bernardo Carielo, psicólogo que atende por videochamada"
            width={1560}
            height={1418}
            prioridade
        />
    </div>
</section>

<!-- TrustPanel -->
<Section variant="white">
    <TrustPanel
        title="O que esperar do seu consultório online"
        intro="A modalidade é regulamentada pelo Conselho Federal de Psicologia. As sessões acontecem por vídeo, com o mesmo cuidado ético do atendimento presencial."
        primaryHref={buildWhatsAppUrl(whatsappMessages.online)}
        primaryLabel="Agendar primeira sessão"
        secondaryHref="/agendar/"
        secondaryLabel="Ver horários disponíveis"
    />
</Section>

<!-- Content -->
<Section variant="white">
    <article class="conversa">
        <!-- Answer Box -->
        <div class="answer-box">
            <p>
                A terapia online é o atendimento psicológico realizado via videochamada segura (Google Meet ou Zoom). 
                Indicada para quem reside fora de Vitória, brasileiros no exterior ou quem busca praticidade, a 
                modalidade mantém o mesmo rigor ético e clínico do consultório. As sessões duram 
                {siteProfile.sessionMinutes.individual} minutos e são autorizadas pelo Conselho Federal de Psicologia.
            </p>
        </div>

        <!-- Decision Grid -->
        <div class="colunas">
            <article>
                <h3>Para quem é</h3>
                <p>Quem viaja muito, mora longe do consultório ou prefere o conforto e a privacidade do próprio ambiente.</p>
            </article>
            <article>
                <h3>Como acontece</h3>
                <p>Encontros semanais por vídeo, com links criptografados e foco total na sua experiência, sem deslocamentos.</p>
            </article>
            <article>
                <h3>O que você precisa</h3>
                <p>Internet estável, um dispositivo com câmera e um lugar onde você não possa ser ouvido ou interrompido.</p>
            </article>
        </div>

        <h2>O que é e como funciona a terapia online</h2>
        <p>
            A terapia online oferece o mesmo acolhimento e ética do atendimento
            presencial, com a flexibilidade de se conectar de onde estiver.
            Regulamentada pelo Conselho Federal de Psicologia (Resolução 9/2024),
            a modalidade permite encontros por videochamadas seguras e criptografadas.
        </p>
        <p>
            Ideal para quem mora fora de <strong>Vitória</strong>, vive em
            outros estados ou países, ou prefere a praticidade de fazer terapia
            de casa. Atendo
            <strong
                >pessoas de todo o Brasil e brasileiros vivendo no exterior</strong
            >, adaptando horários para diferentes fusos horários.
        </p>

        <h2>Vantagens reais da modalidade online</h2>
        <p>
            Diferente do que muitos pensam, o atendimento online não é uma "versão simplificada" da terapia. 
            Ele oferece benefícios práticos que muitas vezes facilitam a continuidade do processo:
        </p>
        <ul>
            <li>
                <strong>Flexibilidade de localização</strong> — sua terapia acompanha você, mesmo em viagens
            </li>
            <li><strong>Economia de tempo</strong> — elimine o estresse e os custos de deslocamento no trânsito</li>
            <li><strong>Ambiente familiar</strong> — estar no seu próprio espaço pode ajudar no relaxamento inicial</li>
            <li>
                <strong>Acessibilidade total</strong> — permite o cuidado para quem tem dificuldades de locomoção
            </li>
            <li>
                <strong>Continuidade preservada</strong> — menos cancelamentos por imprevistos de logística
            </li>
        </ul>

        <h2>Os requisitos para uma boa sessão online</h2>
        <p>
            Para que o processo flua com a mesma profundidade do presencial, recomendo alguns cuidados simples 
            no momento da sessão:
        </p>
        <ul>
            <li><strong>Conexão estável</strong> — de preferência Wi-Fi ou cabo para evitar quedas no áudio</li>
            <li><strong>Lugar privativo</strong> — garantir que ninguém entrará no cômodo durante a sessão</li>
            <li><strong>Fones de ouvido</strong> — aumentam a percepção de sigilo e melhoram o foco na fala</li>
            <li><strong>Bateria carregada</strong> — para não interromper o raciocínio clínico por problemas técnicos</li>
        </ul>

        <!-- Mid-CTA -->
        <div class="mid-cta-box">
            <h3>A dúvida de muitos é: "conseguirei criar vínculo por vídeo?"</h3>
            <p>
                A experiência clínica mostra que o vínculo se constrói na qualidade da escuta e da aceitação, 
                o que atravessa a tela com facilidade. Se quiser experimentar, marcamos uma primeira sessão.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl(whatsappMessages.online)}
                    variant="primary"
                >
                    Falar agora
                </Button>
                <Button href="/agendar/" variant="outline">
                    Ver horários disponíveis
                </Button>
            </div>
        </div>

        <h2>Atendimento para brasileiros no exterior</h2>
        <p>
            Viver em outro país traz desafios emocionais únicos. Atendo brasileiros que precisam falar sobre 
            suas experiências na sua língua nativa, garantindo que as nuances culturais e emocionais sejam 
            plenamente compreendidas pelo terapeuta.
        </p>

        <h2>Segurança e ética digital</h2>
        <p>
            Utilizo ferramentas que respeitam a LGPD e as normas do CFP. Não há gravação de sessões e 
            os links são gerados exclusivamente para o seu horário. O sigilo profissional é 
            rigorosamente o mesmo do atendimento físico.
        </p>
    </article>
</Section>

<!-- Info Grid -->
<Section variant="white">
    <div class="colunas">
        <div>
            <h3>Videochamadas Seguras</h3>
            <p>Uso de Google Meet ou Zoom com criptografia de ponta a ponta para sua total privacidade.</p>
        </div>
        <div>
            <h3>Sigilo Garantido</h3>
            <p>Atendimento 100% regulamentado pelo Código de Ética do Psicólogo e normas do CFP.</p>
        </div>
        <div>
            <h3>Horários Flexíveis</h3>
            <p>Sessões organizadas para se adaptar à sua rotina e fuso horário, se você morar fora.</p>
        </div>
        <div>
            <h3>Brasil e Exterior</h3>
            <p>Acolhimento para brasileiros em qualquer lugar do mundo, sem barreiras geográficas.</p>
        </div>
    </div>
</Section>

<!-- CTA Box -->
<Section variant="beige">
    <div class="cta-box">
        <h3>Agende sua <b>terapia online</b></h3>
        <p>
            Me escreva pelo WhatsApp e combinamos o melhor horário, considerando o seu fuso se você
            estiver fora do Brasil.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.online)}
            variant="primary"
        >
            Falar no WhatsApp
        </Button>
        <p class="cta-box__alt">
            Prefere escolher pela agenda? <a href="/agendar/">Veja os horários disponíveis</a>.
        </p>
    </div>
</Section>

<!-- Related Links -->
<Section variant="white">
    <div class="related-links duas">
        <h3>Veja também</h3>
        <ul>
            <li>
                <a href="/servicos/psicoterapia-individual/"
                    >Psicoterapia Individual em Vitória</a
                >
            </li>
            <li>
                <a href="/servicos/terapia-de-casal/"
                    >Terapia de Casal Online</a
                >
            </li>
            <li>
                <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/"
                    >Psicólogo em Vitória ES</a
                >
            </li>
            <li>
                <a href="/sobre/">Conheça a Abordagem Centrada na Pessoa</a>
            </li>
        </ul>
    </div>
</Section>

<!-- FAQ -->
<Section variant="white" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Dúvidas comuns sobre <b>o atendimento online</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>Quando quiser <b class="sub">começar</b></h2>
        <p>Basta me escrever. Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.online)}
            variant="secondary"
        >
            Falar no WhatsApp
        </Button>
    </div>
</Section>
