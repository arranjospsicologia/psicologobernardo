<script lang="ts">
    import { entityNodes, vitoriaCity } from "$lib/seo/entities";
    import { Section, Button, Breadcrumb, SEO, TrustPanel, buildWhatsAppUrl, whatsappMessages, schemaIds, siteProfile } from "$lib";
    import { Phone, ChevronDown } from "lucide-svelte";

    // Dynamic import to prevent CSS from being bundled in shared chunks
    const LazyDoctoraliaWidgetPromise = import(
        "$lib/components/LazyDoctoraliaWidget.svelte"
    );

    let faqItems = $state([
        {
            question: "Como funciona a psicoterapia individual?",
            answer: "As sessões acontecem uma vez por semana e duram cerca de 60 minutos. Você traz o que estiver vivo para você naquele dia, e é a partir disso que conversamos. Não há um roteiro definido antes.",
            open: false,
        },
        {
            question: "O que esperar da primeira sessão?",
            answer: "A primeira sessão já é um encontro de terapia. Você conta o que quiser contar, no seu tempo, e pode tirar dúvidas. No fim, vemos juntos se faz sentido continuar.",
            open: false,
        },
        {
            question: "Preciso estar em crise para começar?",
            answer: "Não. Muitas pessoas procuram terapia quando percebem que algo se repete, que o cansaço não passa ou que uma decisão importante está difícil de tomar.",
            open: false,
        },
        {
            question: "Quais são os horários de atendimento?",
            answer: "Atendo de segunda a sexta, das 13h30 às 21h. No consultório, há sessões à tarde e à noite. O horário é combinado pelo WhatsApp.",
            open: false,
        },
        {
            question: "Atende presencial e online?",
            answer: "Sim. O atendimento presencial é em Jardim da Penha, Vitória, em frente à UFES. O atendimento online é por videochamada.",
            open: false,
        },
        {
            question: "Você vai me dizer o que fazer?",
            answer: "Não. As decisões são suas. O meu trabalho é escutar com atenção e acompanhar você enquanto entende melhor o que sente e o que quer.",
            open: false,
        },
    ]);

    function toggleFaq(index: number) {
        faqItems = faqItems.map((item, i) => ({
            ...item,
            open: i === index ? !item.open : false,
        }));
    }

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
    title="Psicoterapia individual em Vitória ES | Bernardo Carielo"
    description="Psicoterapia individual para adultos em Jardim da Penha, Vitória, em frente à UFES, e online. Relacionamentos, ansiedade e decisões difíceis. Sessões a partir das 13h30."
    canonical="https://psicologobernardo.com.br/servicos/psicoterapia-individual/"
    jsonLd={serviceSchema}
    preloadImage="/images/servicos/psicoterapia-individual-sala-800w.webp"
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
<section class="service-hero">
    <div class="container">
        <h1>Psicoterapia Individual em Vitória</h1>
        <p class="hero-subtitle">
            Talvez você esteja dando conta de tudo por fora, com um cansaço grande por dentro.
            Ou algo mudou e ficou difícil seguir como antes. A psicoterapia é um tempo semanal
            para olhar para isso com alguém ao lado.
        </p>
        <div class="service-hero-actions">
            <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="primary">
                <Phone size={20} />
                Falar pelo WhatsApp
            </Button>
            <Button href="#agenda" variant="outline">Ver horários na agenda</Button>
        </div>
        <p class="service-hero-note">
            Consultório em Jardim da Penha, em frente à UFES. Segunda a sexta, das 13h30 às 21h.
            Também online.
        </p>
        <div class="hero-image room-photo">
            <img
                src="/images/servicos/psicoterapia-individual-sala-800w.webp"
                srcset="/images/servicos/psicoterapia-individual-sala-400w.webp 400w,
                        /images/servicos/psicoterapia-individual-sala-800w.webp 800w,
                        /images/servicos/psicoterapia-individual-sala-1200w.webp 1200w"
                sizes="(max-width: 600px) calc(100vw - 2.5rem), 560px"
                alt="Sala de atendimento do consultório em Jardim da Penha, com poltrona azul, prateleiras de madeira e plantas"
                loading="eager"
                fetchpriority="high"
                width="800"
                height="800"
            />
        </div>
    </div>
</section>

<!-- Content -->
<Section variant="white">
    <article class="service-content">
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
        <p>
            Se quiser saber mais, escrevi sobre
            <a href="/acp/relacao-principal-ferramenta-terapia/">por que a relação é a principal ferramenta da terapia</a>
            e sobre <a href="/sobre/">a minha trajetória</a>.
        </p>

        <h2>No consultório à tarde e à noite, ou online</h2>
        <p>
            Atendo em <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Jardim da Penha</a>,
            em frente à UFES, de segunda a sexta, a partir das 13h30. Para quem estuda ou trabalha
            por perto, uma sessão à tarde pode caber entre um compromisso e outro.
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

<!-- Agenda -->
<Section variant="white" id="agenda">
    <div class="cta-box">
        <h2>Marque sua primeira sessão</h2>
        <p>
            Escolha um horário na agenda ou me escreva pelo WhatsApp para combinarmos.
        </p>
        <div class="widget-container">
            {#await LazyDoctoraliaWidgetPromise then module}
                <module.default />
            {:catch}
                <a
                    href={siteProfile.externalLinks.doctoralia}
                    rel="nofollow"
                >
                    Agendar consulta via Doctoralia
                </a>
            {/await}
        </div>
        <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="primary">
            <Phone size={20} />
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>

<!-- Related Links -->
<Section variant="beige">
    <div class="related-links">
        <h3>Veja também</h3>
        <ul>
            <li><a href="/psicologo-vitoria-es/">→ Psicólogo em Vitória ES</a></li>
            <li>
                <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/"
                    >→ Consultório em Jardim da Penha</a
                >
            </li>
            <li>
                <a href="/servicos/terapia-online/"
                    >→ Terapia Online para todo o Brasil</a
                >
            </li>
            <li>
                <a href="/servicos/terapia-de-casal/">→ Terapia de Casal</a>
            </li>
        </ul>
    </div>
</Section>

<!-- FAQ -->
<Section variant="white" id="faq">
    <div class="section-header">
        <h2>Perguntas frequentes sobre psicoterapia individual</h2>
    </div>
    <div class="faq-container">
        {#each faqItems as item, index}
            <details class="faq-item" bind:open={item.open}>
                <summary
                    class="faq-question"
                    onclick={(e) => {
                        e.preventDefault();
                        toggleFaq(index);
                    }}
                >
                    <span>{item.question}</span>
                    <ChevronDown
                        size={20}
                        class={item.open ? "chevron open" : "chevron"}
                    />
                </summary>
                <div class="faq-answer">
                    <p>{item.answer}</p>
                </div>
            </details>
        {/each}
    </div>
</Section>

<!-- CTA Final -->
<Section variant="gradient">
    <div class="cta-content">
        <h2>Basta me escrever</h2>
        <p>Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.default)}
            variant="secondary"
            size="lg"
        >
            <Phone size={20} />
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>

<style>
    .service-hero-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
        margin-bottom: 1rem;
    }

    .service-hero-note {
        margin: 0 auto 2rem;
        max-width: 620px;
        color: var(--text-light);
        font-size: 0.95rem;
    }

    /* links do texto visíveis sem depender só da cor */
    .service-content p a,
    .theme-card a {
        color: var(--primary-dark);
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .theme-list {
        display: grid;
        gap: 1rem;
        margin: 1.5rem 0;
    }

    .theme-card {
        padding: 1.4rem 1.6rem;
        border-radius: var(--radius-md);
        background: #fff;
        border: 1px solid rgba(8, 186, 156, 0.16);
        border-left: 4px solid var(--primary-color);
        box-shadow: var(--shadow-sm);
        /* espaço para o cabeçalho fixo ao chegar pela âncora */
        scroll-margin-top: calc(var(--header-height) + 1rem);
    }

    .theme-card h3 {
        margin: 0 0 0.5rem;
    }

    .theme-card p {
        margin: 0;
    }

    .theme-card a {
        display: inline-block;
        margin-top: 0.75rem;
        font-weight: 600;
    }

    @media (max-width: 640px) {
        .service-hero-actions {
            flex-direction: column;
        }
    }
</style>
