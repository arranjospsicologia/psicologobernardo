<script lang="ts">
    import { entityNodes, vitoriaCity } from "$lib/seo/entities";
    import {
        Citacao,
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
            question: "Como funciona a psicoterapia individual?",
            answer: "As sessões costumam ser semanais, mas também podemos combinar outra frequência juntos. Duram cerca de 60 minutos. Você traz o que estiver vivo para você naquele dia, e é a partir disso que conversamos. Não há um roteiro definido antes.",
        },
        {
            question: "O que esperar da primeira sessão?",
            answer: "A primeira sessão já é um encontro de terapia. Você conta o que quiser contar, no seu tempo, e pode tirar dúvidas. No fim, vemos juntos se faz sentido continuar.",
        },
        {
            question: "Preciso estar em crise para começar?",
            answer: "Não. Muitas pessoas procuram terapia quando percebem que algo se repete, que o cansaço não passa ou que uma decisão importante está difícil de tomar.",
        },
        {
            question: "Quais são os horários de atendimento?",
            answer: "Atendo de segunda a sexta, das 13h30 às 21h. O horário é combinado pelo WhatsApp.",
        },
        {
            question: "Atende presencial e online?",
            answer: "Sim. O atendimento presencial é em Jardim da Penha, Vitória, em frente à UFES. O atendimento online é por videochamada.",
        },
        {
            question: "Você vai me dizer o que fazer?",
            answer: "Não. As decisões são suas. O meu trabalho é escutar com atenção e acompanhar você enquanto entende melhor o que sente e o que quer.",
        },
    ];

    const serviceSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/psicoterapia-individual/#webpage",
                url: "https://psicologobernardo.com.br/servicos/psicoterapia-individual/",
                name: "Psicoterapia individual em Vitória ES | Bernardo Carielo",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": schemaIds.serviceIndividual,
                },
            },
            {
                "@type": "Service",
                "@id": schemaIds.serviceIndividual,
                serviceType: "Psicoterapia Individual",
                name: "Psicoterapia individual em Vitória",
                description:
                    "Atendimento psicológico individual em Vitória ES e online, com base na Abordagem Centrada na Pessoa.",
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
                "@id": "https://psicologobernardo.com.br/servicos/psicoterapia-individual/#faq",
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
    title="Psicoterapia individual em Vitória ES | Terapia para adultos"
    description="Psicoterapia individual para adultos em Jardim da Penha, Vitória, em frente à UFES, e online. Relacionamentos, ansiedade e decisões difíceis. Segunda a sexta, das 13h30 às 21h."
    canonical="https://psicologobernardo.com.br/servicos/psicoterapia-individual/"
    jsonLd={serviceSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Psicoterapia Individual" },
    ]}
/>

<!-- Hero -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Psicoterapia Individual</b> em Vitória</h1>
            <p>
                Talvez você esteja cansado de precisar caber onde não cabe. Pode ser em uma relação, no
                trabalho ou na ideia que os outros fazem de você. A psicoterapia é um tempo semanal para
                olhar para isso com alguém ao lado.
            </p>
            <div class="botoes">
                <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="primary">
                    Falar pelo WhatsApp
                </Button>
                <Button href="/agendar/" variant="outline">Ver horários disponíveis</Button>
            </div>
            <p class="nota">
                Consultório em Jardim da Penha, em frente à UFES. Segunda a sexta, das 13h30 às 21h.
                Também online.
            </p>
        </div>
    </div>
    <div class="topo__foto topo__foto--base">
        <Foto
            nome="individual"
            larguras={[780, 1200]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Sala de atendimento do consultório em Jardim da Penha, com poltrona azul, prateleiras de madeira e plantas"
            width={1200}
            height={1200}
            prioridade
        />
    </div>
</section>

<!-- Content -->
<Section variant="white">
    <article class="conversa">
        <h2 id="temas">O que costuma trazer as pessoas até aqui</h2>
        <p>
            Atendo adultos. Cada pessoa chega com a sua história, e alguns assuntos aparecem
            com mais frequência no consultório.
        </p>
        <div class="theme-list">
            <section class="theme-card" id="relacionamentos">
                <h3>Relacionamentos</h3>
                <p>
                    Conflitos que se repetem, um término, a dúvida entre ficar e sair, a
                    dificuldade de dizer o que sente. Na terapia, olhamos com calma para o que
                    acontece com você nas suas relações.
                </p>
                <a href="/experiencia/relacionamento/">Ler sobre relacionamentos</a>
            </section>
            <section class="theme-card" id="ansiedade">
                <h3>Ansiedade</h3>
                <p>
                    A preocupação que não descansa, o corpo tenso, o sono ruim. Em vez de só
                    brigar com a ansiedade, podemos tentar entender o que ela diz sobre o que
                    você está vivendo.
                </p>
                <a href="/experiencia/ansiedade/">Ler sobre ansiedade</a>
            </section>
            <section class="theme-card" id="decisoes">
                <h3>Decisões difíceis</h3>
                <p>
                    Mudar de trabalho ou de cidade, terminar ou começar uma relação, ter filhos.
                    Decisões grandes trazem incerteza e medo. Eu não digo o que você deve fazer.
                    Acompanho você enquanto descobre o que faz sentido para a sua vida.
                </p>
            </section>
        </div>
        <p>
            Também recebo pessoas que chegam por causa de
            <a href="/experiencia/depressao/">depressão</a>,
            <a href="/experiencia/burnout/">burnout</a> ou
            <a href="/experiencia/autoestima/">autoestima</a>. Você não precisa saber dar um nome
            ao que sente para começar.
        </p>

        <h2>Precisar caber onde não cabe</h2>
        <p>
            Para mim, toda terapia tem algo disso. A pessoa se ajusta ao que esperam dela, deixa de
            lado o que sente e, um dia, já não sabe bem o que quer.
        </p>
        <p>
            O caminho que proponho começa por aceitar as suas próprias sensações e levar a sério a
            pessoa que você é. É a partir daí que você pode sentir e decidir como quer ser, dentro das
            condições da sua vida. Isso inclui a sua vontade de corresponder aos outros. Ela também é
            sua, e cabe na conversa.
        </p>

        <h2>Como começamos</h2>
        <p>
            Você me escreve, combinamos um horário e nos encontramos por {siteProfile.sessionMinutes.individual}
            minutos. No fim, vemos juntos se faz sentido continuar.
        </p>
        <p>
            Não é preciso preparar nada nem saber por onde começar. Se der vontade de ficar em
            silêncio por um tempo, também cabe.
        </p>

        <h2>Como é o trabalho</h2>
        <p>
            As sessões costumam ser semanais, e podemos rever a frequência ao longo do caminho.
            Você traz o que estiver vivo naquele dia, e é a partir disso que conversamos.
        </p>
        <p>
            Trabalho com a <strong>Abordagem Centrada na Pessoa</strong>, criada pelo psicólogo
            Carl Rogers. Ela confia que cada pessoa tem recursos próprios para se compreender e
            encontrar outras direções. Para isso, a relação importa muito: que você se sinta
            escutado com empatia, aceito sem julgamento, e que eu esteja ali de verdade, sem
            personagem.
        </p>
        <Citacao
            texto="Mas quando alguém compreende o que ocorre e parece identificar-se comigo, sem querer me analisar ou me julgar, posso crescer nesse clima."
            autor="Carl Rogers"
            obra="De pessoa para pessoa"
            detalhe="2ª ed., 1978, p. 108"
        />
        <p>
            Se quiser saber mais, escrevi sobre
            <a href="/acp/relacao-principal-ferramenta-terapia/">por que a relação é a principal ferramenta da terapia</a>
            e sobre <a href="/sobre/">a minha trajetória</a>.
        </p>

        <h2>No consultório ou online</h2>
        <p>
            Atendo em <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Jardim da Penha</a>,
            em frente à UFES, de segunda a sexta, das 13h30 às 21h.
        </p>
        <p>
            Se vier ao consultório for difícil na sua rotina, também atendo
            <a href="/servicos/terapia-online/">online</a>, por videochamada.
        </p>
    </article>
</Section>

<!-- TrustPanel -->
<Section variant="beige">
    <TrustPanel title="O que vale saber antes de marcar" intro="Local, horário, formato e nota fiscal." />
</Section>

<!-- Marcar -->
<Section variant="white" id="marcar">
    <div class="cta-box">
        <h2>Marque sua <b>primeira sessão</b></h2>
        <p>
            Me escreva pelo WhatsApp e combinamos o horário.
        </p>
        <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="primary">
            Falar pelo WhatsApp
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
            <li><a href="/">Psicólogo em Vitória ES</a></li>
            <li>
                <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/"
                    >Consultório em Jardim da Penha</a
                >
            </li>
            <li>
                <a href="/servicos/terapia-online/"
                    >Terapia Online para todo o Brasil</a
                >
            </li>
            <li>
                <a href="/servicos/psicologo-para-homens/">Psicoterapia para homens</a>
            </li>
            <li>
                <a href="/servicos/terapia-de-casal/">Terapia de Casal</a>
            </li>
        </ul>
    </div>
</Section>

<!-- FAQ -->
<Section variant="white" id="faq">
    <div class="duas">
        <div class="section-header">
        <h2>Perguntas frequentes sobre <b>psicoterapia individual</b></h2>
    </div>
        <Faq items={faqItems} />
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2 class="curto">Basta <b class="sub">me escrever</b></h2>
        <p>Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.default)}
            variant="secondary"
        >
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>
