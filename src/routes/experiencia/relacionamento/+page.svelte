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

    const pageUrl = `${siteProfile.siteUrl}/experiencia/relacionamento/`;
    const pageTitle = "Psicólogo para relacionamentos em Vitória";
    const pageDescription =
        "Psicoterapia individual para quem vive conflitos, ciúme, um término ou a dúvida entre ficar e sair. Em Jardim da Penha, Vitória, em frente à UFES, e online.";

    let faqItems = $state([
        {
            question: "Preciso vir com meu parceiro ou minha parceira?",
            answer: "Não. Na psicoterapia individual, você vem sozinho e o tempo é todo seu. Se os dois quiserem conversar juntos, existe a terapia de casal, que é outro atendimento.",
            open: false,
        },
        {
            question: "A terapia vai me dizer se devo terminar?",
            answer: "Não. Essa decisão é sua. O que podemos fazer é olhar com calma para o que você sente e para o que o relacionamento tem sido para você, até a escolha ficar mais clara.",
            open: false,
        },
        {
            question: "Terminei há pouco tempo. É cedo para começar?",
            answer: "Não é cedo. Algumas pessoas vêm nos primeiros dias, porque dói muito. Outras vêm meses depois, quando percebem que ainda não passou. Você escolhe o momento.",
            open: false,
        },
        {
            question: "E se o problema for com a minha família?",
            answer: "Também cabe aqui. Muita gente vem falar da relação com a mãe, com o pai ou com um filho. Você não precisa estar em um relacionamento amoroso para procurar terapia por esse motivo.",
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
                    url: `${siteProfile.siteUrl}/images/experiencia/relacionamento-350.avif`,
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
    title="Psicólogo para relacionamentos em Vitória ES | Terapia individual"
    description={pageDescription}
    canonical={pageUrl}
    {jsonLd}
    preloadImage="/images/experiencia/relacionamento-350.avif"
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Experiência", href: "/experiencia/" },
        { name: "Relacionamento" },
    ]}
/>

<section class="experience-hero">
    <div class="container">
        <h1>Psicólogo para relacionamentos em Vitória</h1>
        <p class="hero-subtitle">
            A mesma briga de novo, um término que ainda dói, a dúvida entre ficar e sair. Aqui você
            pode falar disso com calma, sem ninguém dizendo o que você deveria fazer.
        </p>
        <div class="hero-buttons">
            <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="primary">
                <Phone size={20} />
                Falar pelo WhatsApp
            </Button>
            <Button href="/servicos/terapia-de-casal/" variant="outline">Ver terapia de casal</Button>
        </div>
        <p class="service-hero-note">
            Consultório em Jardim da Penha, em frente à UFES. Segunda a sexta, das 13h30 às 21h.
            Também online.
        </p>
        <div class="hero-image">
            <picture>
                <source
                    srcset="/images/experiencia/relacionamento-200.avif 200w,
                            /images/experiencia/relacionamento-350.avif 350w"
                    sizes="(max-width: 480px) 200px, 350px"
                    type="image/avif"
                />
                <source
                    srcset="/images/experiencia/relacionamento-200.webp 200w,
                            /images/experiencia/relacionamento-350.webp 350w"
                    sizes="(max-width: 480px) 200px, 350px"
                    type="image/webp"
                />
                <img
                    src="/images/experiencia/relacionamento-350.webp"
                    alt="Ilustração da página sobre relacionamentos"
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
        <h2>O que costuma aparecer</h2>
        <p>
            Relacionamento não é só namoro ou casamento. Pode ser com a mãe, um filho, uma amiga ou
            alguém do trabalho. Estes são alguns assuntos que as pessoas trazem.
        </p>
        <div class="theme-list">
            <section class="theme-card">
                <h3>A mesma briga, de novo</h3>
                <p>
                    O assunto muda, e a discussão termina sempre do mesmo jeito. Ou ninguém briga mais,
                    e o que ficou foi distância.
                </p>
                <a href="/saude-mental/comunicacao-honesta-conversas-dificeis/"
                    >Ler sobre conversas difíceis</a
                >
            </section>
            <section class="theme-card">
                <h3>Ciúme e medo de perder</h3>
                <p>
                    Esperar uma resposta com o celular na mão. Saber que está cobrando demais e não
                    conseguir parar. Ou viver isso do outro lado, sendo cobrado.
                </p>
                <a href="/saude-mental/ciumes-excessivo-cuidado-controle/">Ler sobre ciúme</a>
            </section>
            <section class="theme-card">
                <h3>Ficar ou sair</h3>
                <p>
                    Gostar da pessoa e não estar bem. Pensar em terminar e ter medo de se arrepender.
                    Eu não digo o que você deve fazer. Acompanho você enquanto descobre.
                </p>
            </section>
            <section class="theme-card">
                <h3>Depois do fim</h3>
                <p>
                    A casa mais vazia, os planos que perderam o lugar, a vontade de mandar mensagem. Um
                    término também é um luto, e cada pessoa tem o seu tempo.
                </p>
            </section>
        </div>

        <h2>Como a terapia pode ajudar</h2>
        <p>
            Eu não tomo partido e não procuro um culpado. Escuto como você vive essa relação: o que
            espera dela, o que tem engolido e o que ainda não conseguiu dizer.
        </p>
        <p>
            Trabalho com a <strong>Abordagem Centrada na Pessoa</strong>, criada pelo psicólogo Carl
            Rogers. Nela, a relação entre nós dois também importa. Ser escutado sem julgamento, e com
            franqueza, pode abrir espaço para você se escutar melhor. Isso não garante que o
            relacionamento vá melhorar ou durar. Pode ajudar você a se entender dentro dele e a fazer
            escolhas mais suas.
        </p>
        <p>
            Se existe agressão, ameaça ou medo na relação, a sua segurança vem primeiro. A Central de
            Atendimento à Mulher atende pelo 180, a qualquer hora. Em uma emergência, ligue 190. A
            terapia pode apoiar você nesse momento, mas não substitui essa proteção.
        </p>

        <h2>Terapia individual ou de casal?</h2>
        <p>
            Se vocês dois querem olhar juntos para a relação, a
            <a href="/servicos/terapia-de-casal/">terapia de casal</a> costuma ser o melhor começo. Se
            só você quer vir, ou se há algo que precisa pensar sozinho antes, comece pela individual.
            Escrevi sobre isso em
            <a href="/psicoterapia/quando-so-um-do-casal-quer-terapia/"
                >quando só um do casal quer terapia</a
            >. Se ainda estiver em dúvida, me conte por mensagem e vemos juntos.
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
        <h2>Perguntas frequentes sobre terapia e relacionamentos</h2>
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
            <li><a href="/servicos/terapia-de-casal/">→ Terapia de casal</a></li>
            <li><a href="/servicos/psicologo-para-homens/">→ Psicoterapia para homens</a></li>
            <li><a href="/experiencia/ansiedade/">→ Ansiedade</a></li>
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
