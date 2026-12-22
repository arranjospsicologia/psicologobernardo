<script lang="ts">
    import { entityNodes, vitoriaCity } from "$lib/seo/entities";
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

    const pageUrl = `${siteProfile.siteUrl}/servicos/psicologo-para-homens/`;

    let faqItems = $state([
        {
            question: "Preciso saber falar do que sinto para começar?",
            answer: "Não. Você pode começar por algo que aconteceu na semana, por uma briga ou por uma decisão parada. Também pode dizer que não sabe por onde começar. A conversa segue a partir daí.",
            open: false,
        },
        {
            question: "Psicólogo atende disfunção erétil e ejaculação precoce?",
            answer: "Sim. Atendo homens com dificuldades sexuais em psicoterapia individual, o que inclui também a falta de desejo e a sensação de não ter controle sobre ele. Quem investiga as causas físicas é o médico, em geral o urologista, e essa avaliação é importante quando a dificuldade se repete. As duas coisas podem ser feitas ao mesmo tempo.",
            open: false,
        },
        {
            question: "Você atende só homens?",
            answer: "Não. Atendo adultos em psicoterapia individual, e também casais. Esta página existe porque alguns homens me procuram querendo falar do que é ser homem na vida deles, e outros nunca fizeram terapia e têm dúvidas sobre como é.",
            open: false,
        },
        {
            question: "Esse espaço é para todos os homens?",
            answer: "Sim, para homens de qualquer idade adulta, história ou orientação sexual, cis ou trans. Não parto de uma ideia pronta de como um homem deve ser.",
            open: false,
        },
        {
            question: "Qual é a diferença entre a psicoterapia individual e a roda de conversa?",
            answer: "Na psicoterapia individual, o tempo é todo seu e os encontros são regulares. Na roda, a conversa é entre vários homens, e escutar os outros também faz parte da experiência. Uma não substitui a outra, e é possível participar das duas.",
            open: false,
        },
        {
            question: "Procuro terapia para meu companheiro, filho ou amigo. Como faço?",
            answer: "Você pode compartilhar esta página com ele. É importante que a vontade de vir seja dele, então o melhor é que ele mesmo me escreva para combinar o horário.",
            open: false,
        },
        {
            question: "O que eu disser fica entre nós?",
            answer: "Sim. O sigilo é um dever do psicólogo, previsto no Código de Ética. As poucas exceções previstas em lei e no Código existem para proteger pessoas em risco, e posso explicar isso na primeira sessão.",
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
                name: "Psicoterapia para homens em Vitória ES | Bernardo Carielo",
                inLanguage: "pt-BR",
                isPartOf: { "@id": schemaIds.website },
                about: { "@id": `${pageUrl}#service` },
            },
            {
                "@type": "Service",
                "@id": `${pageUrl}#service`,
                serviceType: "Psicoterapia individual",
                name: "Psicoterapia para homens em Vitória",
                description:
                    "Psicoterapia individual para homens adultos em Jardim da Penha, Vitória ES, e online, com base na Abordagem Centrada na Pessoa.",
                provider: { "@id": schemaIds.organization },
                audience: { "@type": "PeopleAudience", suggestedGender: "male", suggestedMinAge: 18 },
                areaServed: [vitoriaCity, { "@type": "Country", name: "Brasil" }],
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
    title="Psicólogo para homens em Vitória ES | Bernardo Carielo"
    description="Psicoterapia para homens em Jardim da Penha, Vitória, em frente à UFES, e online. Relações, trabalho, vida sexual, paternidade e decisões, no seu ritmo."
    canonical={pageUrl}
    {jsonLd}
    preloadImage="/images/sobre/bernardo-profissional-450w.webp"
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Psicoterapia para homens" },
    ]}
/>

<!-- Hero -->
<section class="service-hero">
    <div class="container">
        <h1>Psicólogo para homens em Vitória</h1>
        <p class="hero-subtitle">
            Dar conta de tudo e não deixar ninguém ver que algo pesa. Muitos homens passam anos
            performando um papel que não pertence a eles. Aqui você pode falar sem precisar sustentar
            esse papel.
        </p>
        <div class="service-hero-actions">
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
        <div class="hero-image room-photo portrait">
            <img
                src="/images/sobre/bernardo-profissional-450w.webp"
                srcset="/images/sobre/bernardo-profissional-225w.webp 225w,
                        /images/sobre/bernardo-profissional-450w.webp 450w,
                        /images/sobre/bernardo-profissional.webp 900w"
                sizes="(max-width: 480px) 280px, 320px"
                alt="Bernardo Carielo, psicólogo em Vitória ES"
                loading="eager"
                width="450"
                height="600"
            />
        </div>
    </div>
</section>

<!-- Conteúdo -->
<Section variant="white">
    <article class="service-content service-content--links">
        <h2>Performar algo que não é seu</h2>
        <p>
            Em geral, a terapia dos homens passa por isto: precisar performar algo que não pertence a
            si mesmo. Pode ser o forte da casa, o que nunca se abala, o que está sempre disposto.
            Muitos aprenderam cedo que homem é assim e seguem no papel mesmo quando ele já não serve.
        </p>
        <p>
            Com o tempo, fica difícil separar o que você quer do que faz porque esperam de você. Na
            terapia, dá para olhar para essa diferença com calma. Eu não parto de uma ideia pronta de
            homem. Parto do que você me conta.
        </p>

        <h2>O que alguns homens trazem para a terapia</h2>
        <p>
            Cada homem chega com a própria história. Estes são alguns assuntos que aparecem, e o seu
            pode ser outro.
        </p>
        <div class="theme-list">
            <section class="theme-card">
                <h3>Relações</h3>
                <p>
                    Uma separação, brigas que se repetem, a sensação de estar longe de quem mora com
                    você. Às vezes o que incomoda só aparece como silêncio ou irritação.
                </p>
                <a href="/experiencia/relacionamento/">Ler sobre relacionamentos</a>
            </section>
            <section class="theme-card">
                <h3>Trabalho e cobrança</h3>
                <p>
                    Dar conta de tudo, sustentar a casa, não poder falhar. Quando o seu valor parece
                    depender do que você entrega, até descansar fica difícil.
                </p>
                <a href="/experiencia/burnout/">Ler sobre burnout</a>
            </section>
            <section class="theme-card">
                <h3>Vida sexual</h3>
                <p>
                    O sexo que virou uma prova, o desejo que sumiu, o medo de falhar de novo. É um
                    motivo comum para um homem procurar terapia, e nem sempre é fácil dizer.
                </p>
                <a href="#vida-sexual">Ler mais nesta página</a>
            </section>
            <section class="theme-card">
                <h3>Paternidade</h3>
                <p>
                    Querer ser um pai presente sem ter tido um modelo disso. Ou olhar de novo para a
                    relação com o seu próprio pai.
                </p>
            </section>
            <section class="theme-card">
                <h3>Decisões e medo</h3>
                <p>
                    Mudar de trabalho, terminar uma relação, recomeçar. Eu não digo o que você deve
                    fazer. Acompanho você enquanto descobre o que faz sentido para a sua vida.
                </p>
            </section>
        </div>

        <h2>Você não precisa chegar sabendo falar de sentimentos</h2>
        <p>
            Dá para começar por um fato: uma discussão, uma noite sem dormir, uma mensagem que você
            não respondeu. Se não vier palavra nenhuma, também tudo bem. Vamos no seu ritmo.
        </p>
        <p>
            Escrevi mais sobre isso em
            <a href="/homens/terapia-para-homens/"
                >por que é tão difícil para muitos homens falar sobre o que sentem</a
            >
            e em
            <a href="/homens/preco-psiquico-nunca-depender-ninguem/"
                >o preço psíquico de nunca depender de ninguém</a
            >.
        </p>

        <h2 id="vida-sexual">Quando o assunto é a vida sexual</h2>
        <p>
            No sexo, a cobrança por desempenho também pesa. Muitos homens procuram terapia depois de
            brochar. Outros vêm por causa da ejaculação
            precoce, da falta de desejo ou de um desejo que parece ocupar espaço demais. Alguns contam
            isso na primeira mensagem, e outros só depois de algumas sessões. Você escolhe quando falar.
        </p>
        <p>
            Uma falha de vez em quando acontece. Quando a dificuldade se repete, vale marcar também um
            urologista, porque ela pode ter causa física, como um problema de circulação ou o efeito de
            um remédio. A consulta médica e a terapia podem andar juntas, e uma não precisa esperar
            pela outra.
        </p>
        <p>
            Aqui, conversamos sobre o que você vive nesses momentos: o medo de que aconteça de novo, a
            sensação de precisar provar alguma coisa, o silêncio que fica com a outra pessoa. Não prometo que a terapia
            resolva a dificuldade. Posso oferecer um lugar onde dá para falar disso a sério, sem
            precisar fazer piada.
        </p>

        <h2>Minha experiência com homens</h2>
        <p>
            Desde 2022 coordeno a Roda de Conversa Terapêutica Entre Homens, em parceria com o
            EncontroACP. Também facilito a Roda de Conversa sobre Masculinidades, da Arranjos
            Psicologia.
        </p>
        <p>
            Nesses encontros, um homem pode escutar outro sem precisar disputar, consertar ou dar
            conselho. E pode perceber que não é o único a viver certas coisas. Essa experiência vem
            comigo para o consultório, onde o tempo é só seu.
        </p>

        <h2>Como começamos</h2>
        <p>
            Você me escreve, combinamos um horário e nos encontramos por {siteProfile.sessionMinutes.individual}
            minutos. No fim, vemos juntos se faz sentido continuar. As sessões costumam ser semanais.
        </p>
        <p>
            A terapia para homens não é uma técnica à parte. É psicoterapia individual, com atenção ao
            que ser homem significou na sua história. Trabalho com a <strong>Abordagem Centrada na Pessoa</strong>, criada pelo psicólogo Carl
            Rogers. Nela, a relação importa muito: que você seja escutado com empatia, aceito sem
            julgamento, e que eu esteja ali de verdade. Se quiser saber mais, veja
            <a href="/servicos/psicoterapia-individual/">como funciona a psicoterapia individual</a>.
        </p>
    </article>
</Section>

<Section variant="beige">
    <TrustPanel title="O que vale saber antes de marcar" intro="Local, horário, formato e nota fiscal." />
</Section>

<!-- FAQ -->
<Section variant="white" id="faq">
    <div class="section-header">
        <h2>Perguntas frequentes</h2>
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
            <li><a href="/servicos/grupos-e-rodas/">→ Grupos e rodas</a></li>
            <li>
                <a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/"
                    >→ Consultório em Jardim da Penha</a
                >
            </li>
        </ul>
    </div>
</Section>

<!-- CTA Final -->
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
    .service-hero-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
        margin-bottom: 1rem;
    }

    .portrait {
        max-width: 320px !important;
    }

    @media (max-width: 640px) {
        .service-hero-actions {
            flex-direction: column;
        }

        .portrait {
            max-width: 280px !important;
        }
    }
</style>
