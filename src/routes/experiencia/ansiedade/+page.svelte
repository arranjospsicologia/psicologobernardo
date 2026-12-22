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
    } from "$lib";
    import { Phone, ChevronDown } from "lucide-svelte";

    const pageUrl = `${siteProfile.siteUrl}/experiencia/ansiedade/`;
    const pageTitle = "Psicólogo para ansiedade em Vitória";
    const pageDescription =
        "Psicoterapia para quem convive com ansiedade, em Jardim da Penha, Vitória, em frente à UFES, e online. Um tempo para entender o que você está vivendo, no seu ritmo.";

    let faqItems = $state([
        {
            question: "A terapia ajuda na ansiedade?",
            answer: "Pode ajudar, sim. Muitas pessoas passam a entender melhor o que dispara a ansiedade e como respondem a ela. Isso não acontece igual para todo mundo, e eu não tenho como prometer um resultado. Ao longo das sessões, vamos percebendo juntos se está fazendo sentido para você.",
            open: false,
        },
        {
            question: "Preciso ter um diagnóstico para começar?",
            answer: "Não. Você pode vir porque anda preocupado demais, porque dorme mal ou porque sente que algo não vai bem. Se em algum momento uma avaliação médica puder ajudar, conversamos sobre isso.",
            open: false,
        },
        {
            question: "Quanto tempo leva?",
            answer: "Depende de você e do que está vivendo. Não trabalho com um número fechado de sessões. De tempos em tempos, conversamos sobre como está sendo e sobre o que faz sentido dali para a frente.",
            open: false,
        },
        {
            question: "A terapia substitui o remédio?",
            answer: "São cuidados diferentes, e podem andar juntos. Quem avalia a necessidade de remédio é o médico. Se você já toma algum, não pare por conta própria: converse com quem receitou.",
            open: false,
        },
        {
            question: "Dá para fazer online?",
            answer: "Sim. O atendimento online é regulamentado pelo Conselho Federal de Psicologia. Você só precisa de uma boa conexão e de um lugar onde possa falar com privacidade.",
            open: false,
        },
    ]);

    function toggleFaq(index: number) {
        faqItems = faqItems.map((item, i) => ({
            ...item,
            open: i === index ? !item.open : false,
        }));
    }

    const jsonLd = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: pageTitle,
                inLanguage: "pt-BR",
                isPartOf: { "@id": schemaIds.website },
                mainEntity: { "@id": `${pageUrl}#article` },
            },
            {
                "@type": "Article",
                "@id": `${pageUrl}#article`,
                headline: pageTitle,
                name: pageTitle,
                datePublished: "2025-12-16",
                dateModified: "2026-12-22",
                description: pageDescription,
                author: { "@id": schemaIds.person },
                publisher: { "@id": schemaIds.organization },
                image: {
                    "@type": "ImageObject",
                    url: `${siteProfile.siteUrl}/images/experiencia/ansiedade-350.avif`,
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
                "@id": `${pageUrl}#faq`,
                mainEntity: faqItems.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: { "@type": "Answer", text: item.answer },
                })),
            },
        ],
    });
</script>

<SEO
    title="Psicólogo para ansiedade em Vitória ES | Bernardo Carielo"
    description={pageDescription}
    canonical={pageUrl}
    {jsonLd}
    preloadImage="/images/experiencia/ansiedade-350.avif"
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Experiência", href: "/experiencia/" },
        { name: "Ansiedade" },
    ]}
/>

<section class="experience-hero">
    <div class="container">
        <h1>Psicólogo para ansiedade em Vitória</h1>
        <p class="hero-subtitle">
            Quando a cabeça não para e o corpo fica em alerta, até descansar vira esforço. A terapia
            é um tempo na semana para olhar para isso com calma, com alguém ao lado.
        </p>
        <div class="hero-buttons">
            <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="primary">
                <Phone size={20} />
                Falar pelo WhatsApp
            </Button>
            <Button href="/agendar/" variant="outline">Ver agenda online</Button>
        </div>
        <p class="service-hero-note">
            Consultório em Jardim da Penha, em frente à UFES. Segunda a sexta, das 13h30 às 21h.
            Também online.
        </p>
        <div class="hero-image">
            <picture>
                <source
                    srcset="/images/experiencia/ansiedade-200.avif 200w,
                            /images/experiencia/ansiedade-350.avif 350w"
                    sizes="(max-width: 480px) 200px, 350px"
                    type="image/avif"
                />
                <source
                    srcset="/images/experiencia/ansiedade-200.webp 200w,
                            /images/experiencia/ansiedade-350.webp 350w"
                    sizes="(max-width: 480px) 200px, 350px"
                    type="image/webp"
                />
                <img
                    src="/images/experiencia/ansiedade-350.webp"
                    alt="Ilustração da página sobre ansiedade"
                    width="350"
                    height="350"
                    loading="eager"
                    fetchpriority="high"
                />
            </picture>
        </div>
    </div>
</section>

<Section variant="white">
    <article class="experience-content service-content--links">
        <h2>Como a ansiedade aparece no dia a dia</h2>
        <p>
            Sentir ansiedade faz parte da vida. Ela vem antes de uma prova, de uma conversa importante
            ou de uma notícia que demora a chegar. Fica mais difícil quando ela não vai embora, ou
            quando vem sem que você entenda o motivo.
        </p>
        <p>
            Para algumas pessoas, é a cabeça que repassa a mesma conversa às três da manhã. Para
            outras, é o corpo que avisa, com o peito apertado ou o coração acelerado. E há quem comece
            a evitar lugares e encontros aos poucos, e só perceba quando a vida já ficou menor.
        </p>
        <p>
            Se o que você sente no corpo é novo ou forte, vale procurar também um médico. Um cuidado
            não impede o outro.
        </p>

        <h2>O que fazemos com a ansiedade na terapia</h2>
        <p>
            Não tenho uma receita para a ansiedade sumir. O que posso oferecer é tempo e atenção para
            entendermos o que ela diz sobre a sua vida agora. Ela pode ter a ver com uma cobrança que
            não dá trégua, ou com algo que você sente e ainda não conseguiu dizer a ninguém.
        </p>
        <p>
            Trabalho com a <strong>Abordagem Centrada na Pessoa</strong>, criada pelo psicólogo Carl
            Rogers. Na prática, isso quer dizer que não chego com um plano pronto para você. Escuto,
            procuro compreender como é viver isso do seu lugar e acompanho o seu ritmo. Quando
            alguém pode olhar para o que sente sem se condenar, muitas vezes encontra outras formas
            de responder ao que vive.
        </p>
        <p>
            Escrevi mais sobre isso em
            <a href="/psicoterapia/protocolo-tratamento-ansiedade/"
                >o que os protocolos de tratamento de ansiedade não contam</a
            >
            e sobre
            <a href="/saude-mental/ansiedade-sinais-desacelerar/">os sinais de que é hora de desacelerar</a>.
        </p>

        <h2>Quando a ansiedade vem de uma decisão</h2>
        <p>
            Mudar de trabalho, terminar uma relação ou sair da cidade costuma dar medo, mesmo quando
            você quer a mudança. Eu não digo o que você deve fazer. Acompanho você enquanto entende o
            que está em jogo. As
            <a href="/servicos/psicoterapia-individual/#decisoes">decisões difíceis</a> são um dos
            assuntos mais comuns no meu consultório.
        </p>

        <h2>Como começamos</h2>
        <p>
            Você me escreve, combinamos um horário e nos encontramos por {siteProfile.sessionMinutes.individual}
            minutos. No fim, vemos juntos se faz sentido continuar. As sessões costumam ser
            semanais, no consultório ou online. Se quiser saber mais, veja
            <a href="/servicos/psicoterapia-individual/">como funciona a psicoterapia individual</a>.
        </p>
    </article>
</Section>

<Section variant="beige">
    <TrustPanel title="O que vale saber antes de marcar" intro="Local, horário, formato e nota fiscal." />
</Section>

<Section variant="white" id="faq">
    <div class="section-header">
        <h2>Perguntas frequentes sobre terapia e ansiedade</h2>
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
                    <ChevronDown size={20} class={item.open ? "chevron open" : "chevron"} />
                </summary>
                <div class="faq-answer">
                    <p>{item.answer}</p>
                </div>
            </details>
        {/each}
    </div>
</Section>

<Section variant="beige">
    <div class="related-links">
        <h3>Veja também</h3>
        <ul>
            <li><a href="/servicos/psicoterapia-individual/">→ Psicoterapia individual</a></li>
            <li><a href="/servicos/terapia-online/">→ Terapia online</a></li>
            <li><a href="/experiencia/burnout/">→ Burnout e esgotamento no trabalho</a></li>
            <li><a href="/experiencia/depressao/">→ Depressão e tristeza que não passa</a></li>
            <li><a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">→ Consultório em Jardim da Penha</a></li>
        </ul>
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2>Basta me escrever</h2>
        <p>Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="secondary" size="lg">
            <Phone size={20} />
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>

<style>
    .hero-buttons {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
        margin: 1.5rem 0 1rem;
    }

    .hero-image {
        width: fit-content;
        margin: 0 auto;
    }

    @media (max-width: 560px) {
        .hero-buttons {
            flex-direction: column;
            align-items: center;
        }
    }
</style>
