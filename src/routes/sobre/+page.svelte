<script lang="ts">
    import { organizationNode, personFullNode, websiteNode } from "$lib/seo/entities";
    import { Citacao, Section, Button, Breadcrumb, SEO, buildWhatsAppUrl, whatsappMessages, schemaIds, siteProfile } from "$lib";
    import { Phone } from "lucide-svelte";

    const aboutSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/sobre/#webpage",
                url: "https://psicologobernardo.com.br/sobre/",
                name: "Sobre Bernardo Carielo – Psicólogo em Vitória ES | Abordagem Centrada na Pessoa",
                inLanguage: "pt-BR",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                mainEntity: {
                    "@id": schemaIds.person,
                },
            },
            personFullNode({
                alumniOf: [
                    {
                        "@type": "EducationalOrganization",
                        name: "Universidade Federal do Espírito Santo",
                        alternateName: "UFES",
                        url: "https://ufes.br",
                    },
                    {
                        "@type": "EducationalOrganization",
                        name: "EncontroACP",
                    },
                ],
                knowsAbout: [
                    "Abordagem Centrada na Pessoa",
                    "Psicoterapia Humanista",
                    "Terapia de Casal",
                    "Supervisão Clínica",
                    "Saúde Mental",
                    "Masculinidades",
                    "Ansiedade",
                    "Depressão",
                ],
                workLocation: { "@id": schemaIds.organization },
            }),
            websiteNode(),
            organizationNode(),
        ],
    };

    const approachItems = [
        {
            title: "A relação vem primeiro",
            desc: "O que mais importa é como nos encontramos: que você se sinta escutado, e que eu esteja presente de verdade.",
        },
        {
            title: "Você decide a direção",
            desc: "Não digo quem você deve ser nem o que deve fazer. Ajudo você a reconhecer o que sente, o que precisa e quais são os seus limites.",
        },
        {
            title: "No seu ritmo",
            desc: "Acolho o que está vivo agora, inclusive a vontade de não falar de certas coisas.",
        },
        {
            title: "Conversa simples",
            desc: "Sem jargão, sem roteiro pronto e sem promessa fácil.",
        },
    ];

    const talks = [
        { when: "2026", what: 'Palestra "O Interlocutor Sem Organismo: Rastros da IA sobre Formatividade na ACP"', where: "1º Congresso On-line do Conexão Formativa" },
        { what: "Conversa sobre masculinidade", where: "Bolo, Café e ACP, do EncontroACP" },
        { what: "Grupo de Aprofundamento Teórico, como facilitador", where: "Arranjos Psicologia" },
    ];

    const history = [
        { when: "2018 até hoje", what: "Psicoterapeuta e responsável técnico", where: "Arranjos Psicologia" },
        { when: "2023 até hoje", what: "Formação continuada em clínica na ACP", where: "EncontroACP" },
        { when: "2022", what: "Formação em prática da psicologia clínica na ACP", where: "EncontroACP" },
        { when: "2021", what: "Formação na ACP", where: "EncontroACP" },
        { when: "2017 a 2018", what: "Formação em psicologia clínica na ACP (interrompida)", where: "Areté" },
        { when: "2017", what: "Graduação em Psicologia", where: "Universidade Federal do Espírito Santo (UFES)" },
        { when: "2017", what: "Curso de introdução à ludoterapia", where: "Areté" },
        { when: "2016 a 2017", what: "Coordenação de grupo e atendimento clínico", where: "Serviço de Atenção Psicológica ao Graduando, UFES" },
        { when: "2016 a 2017", what: "Estágios em clínica humanista e clínica psicanalítica", where: "Núcleo de Psicologia Aplicada, UFES" },
        { when: "2016", what: "Extensão: habilidades psicológicas em atletas e prática esportiva entre estudantes", where: "UFES" },
        { when: "2015", what: "Formação em terapia por contingências de reforçamento", where: "Instituto Interage" },
        { when: "2013", what: "Oficina sobre sexualidade e prevenção às DST/Aids", where: "UFES" },
    ];
</script>

<SEO
    title="Sobre Bernardo Carielo – Psicólogo em Vitória ES | Abordagem Centrada na Pessoa"
    description="Conheça Bernardo Carielo (CRP 16/5527), psicólogo clínico em Vitória ES, com formação em Abordagem Centrada na Pessoa. Atendimento presencial em Jardim da Penha e online para todo o Brasil."
    canonical="https://psicologobernardo.com.br/sobre/"
    type="profile"
    image="https://psicologobernardo.com.br/images/bernardo-avatar.jpg"
    jsonLd={aboutSchema}
    preloadImage="/images/sobre/bernardo-profissional-450w.webp"
/>

<!-- Breadcrumb -->
<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Sobre" }]} />

<!-- Topo -->
<section class="sobre-hero gradient-hero">
    <div class="sobre-hero-shapes">
        <div class="sobre-shape sobre-shape--1"></div>
        <div class="sobre-shape sobre-shape--2"></div>
        <div class="sobre-shape sobre-shape--3"></div>
    </div>
    <div class="container hero-grid">
        <div class="hero-content">
            <span class="sobre-eyebrow">Psicólogo em Vitória ES</span>
            <h1>Sobre Bernardo Carielo</h1>
            <p class="hero-subtitle">
                Sou psicólogo clínico, formado pela UFES, e trabalho com a
                <strong>Abordagem Centrada na Pessoa</strong>. Atendo adultos em Jardim da Penha, em
                frente à UFES, e online.
            </p>
            <div class="hero-badges">
                <span class="badge badge--primary">{siteProfile.crp}</span>
                <span class="badge">Na clínica desde 2016</span>
            </div>
        </div>
        <div class="hero-image">
            <picture>
                <source
                    type="image/avif"
                    srcset="/images/sobre/bernardo-profissional-225w.avif 225w,
                            /images/sobre/bernardo-profissional-450w.avif 450w,
                            /images/sobre/bernardo-profissional.avif 900w"
                    sizes="(max-width: 480px) 225px, 450px"
                />
                <img
                    src="/images/sobre/bernardo-profissional-450w.webp"
                    srcset="/images/sobre/bernardo-profissional-225w.webp 225w,
                            /images/sobre/bernardo-profissional-450w.webp 450w,
                            /images/sobre/bernardo-profissional.webp 900w"
                    sizes="(max-width: 480px) 225px, 450px"
                    alt="Psicólogo Bernardo Carielo, clínico em Vitória ES"
                    width="450"
                    height="600"
                    loading="eager"
                    fetchpriority="high"
                />
            </picture>
        </div>
    </div>
</section>

<!-- Trajetória -->
<Section variant="white" id="trajetoria">
    <div class="sobre-text">
        <h2>Minha trajetória</h2>
        <p>
            Comecei na Física, como professor. Depois, quis me aprofundar nas questões que nos tornam
            pessoas, e fui estudar Psicologia na UFES.
        </p>
        <p>
            Atendi pela primeira vez em 2016, ainda como estudante, no serviço de atenção psicológica
            aos alunos da universidade. Me formei em 2017. Desde 2018 atendo pela
            <a href={siteProfile.externalLinks.arranjos} target="_blank" rel="noopener">Arranjos Psicologia</a>,
            onde sou responsável técnico.
        </p>
        <p>
            Foi na Abordagem Centrada na Pessoa, criada por Carl Rogers, que encontrei o meu jeito de
            trabalhar. Sigo em formação continuada em clínica no
            <a href="https://encontroacp.com.br" target="_blank" rel="noopener">EncontroACP</a>.
        </p>
    </div>
</Section>

<!-- Como trabalho -->
<Section variant="beige" id="abordagem">
    <div class="sobre-text">
        <h2>Como trabalho</h2>
        <p>
            Acredito que cada pessoa pode encontrar caminhos próprios quando é escutada com presença e
            consideração genuínas.
        </p>
        <Citacao
            texto="[...] creio que a compreensão profunda é a dádiva mais preciosa que podemos oferecer ao outro."
            autor="Carl Rogers"
            obra="A pessoa como centro"
            detalhe="1977, p. 87"
        />
    </div>
    <ul class="approach-list">
        {#each approachItems as item}
            <li class="approach-item">
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
            </li>
        {/each}
    </ul>
</Section>

<!-- Quem atendo -->
<Section variant="white" id="para-quem">
    <div class="sobre-text">
        <h2>Quem atendo</h2>
        <p>
            Meu trabalho principal é a
            <a href="/servicos/psicoterapia-individual/">psicoterapia individual</a> com adultos e
            idosos. As pessoas chegam sobretudo para falar de
            <a href="/experiencia/relacionamento/">relacionamentos</a>, de
            <a href="/experiencia/ansiedade/">ansiedade</a> e de
            <a href="/servicos/psicoterapia-individual/#decisoes">decisões</a> que trazem incerteza e
            medo.
        </p>
        <p>
            Também acompanho quem vive um luto, uma <a href="/experiencia/depressao/">tristeza que não passa</a>,
            o <a href="/experiencia/burnout/">esgotamento no trabalho</a> ou questões de sexualidade e
            gênero. Atendo ainda <a href="/servicos/terapia-de-casal/">casais</a> e famílias. Se o que
            você vive não está aqui, me escreva mesmo assim.
        </p>
        <p>As sessões podem ser em português ou em inglês.</p>
    </div>
</Section>

<!-- Grupos -->
<Section variant="beige" id="grupos">
    <div class="sobre-text">
        <h2>O que vivo nos grupos</h2>
        <p>
            Desde 2022 coordeno a Roda de Conversa Terapêutica Entre Homens, em parceria com o
            EncontroACP. Na Arranjos, facilito a Roda de Conversa sobre Masculinidades.
        </p>
        <p>
            No grupo, a relação com os outros também faz parte da experiência. Alguém conta algo seu, e
            outra pessoa se reconhece ali. Essa vivência acompanha a minha escuta no consultório,
            inclusive na <a href="/servicos/psicologo-para-homens/">psicoterapia para homens</a>.
        </p>
        <p>
            Os grupos acontecem pela Arranjos.
            <a href={siteProfile.externalLinks.arranjosProjects} target="_blank" rel="noopener"
                >Ver os grupos e projetos</a
            >.
        </p>
    </div>
</Section>

<!-- Formação e experiência -->
<Section variant="white" id="formacao">
    <div class="sobre-text">
        <h2>Formação e experiência</h2>
        <dl class="history">
            {#each history as item}
                <div>
                    <dt>{item.when}</dt>
                    <dd>
                        <strong>{item.what}</strong>
                        <span>{item.where}</span>
                    </dd>
                </div>
            {/each}
        </dl>
        <p class="registro">
            {siteProfile.fullName}, {siteProfile.crp}. Trabalho sob o Código de Ética do psicólogo, com
            sigilo e respeito à sua autonomia. Quando outro cuidado for necessário, converso com você
            sobre um encaminhamento.
        </p>
    </div>
</Section>

<!-- Palestras, estudo e IA -->
<Section variant="beige" id="palestras">
    <div class="sobre-text">
        <h2>Palestras e estudo</h2>
        <ul class="talks">
            {#each talks as talk}
                <li>
                    <strong>{talk.what}</strong>
                    <span>{talk.where}{#if talk.when}, {talk.when}{/if}</span>
                </li>
            {/each}
        </ul>

        <div class="ia-note" id="inteligencia-artificial">
            <h3>Inteligência artificial</h3>
            <p>
                Também ensino profissionais a usar inteligência artificial na gestão do trabalho e na
                tomada de decisões.
            </p>
            <p>
                A inteligência artificial não participa das sessões. Quando a uso para organizar
                registros, é com a sua autorização, sem dados que identifiquem você e com a minha
                revisão. <a
                    href="https://arranjospsicologia.com.br/ia-nos-registros"
                    target="_blank"
                    rel="noopener">Ler o termo sobre IA nos registros</a
                >.
            </p>
        </div>
    </div>
</Section>

<!-- CTA -->
<Section variant="gradient" id="cta">
    <div class="cta-content">
        <h2>Vamos conversar?</h2>
        <p>Basta me escrever. Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="secondary" size="lg">
            <Phone size={20} />
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>

<style>
    .sobre-text {
        max-width: 760px;
        margin: 0 auto;
    }

    .sobre-text h2 {
        margin-bottom: 1rem;
    }

    .sobre-text p {
        margin: 0 0 1rem;
        line-height: 1.75;
    }

    .sobre-text p:last-child {
        margin-bottom: 0;
    }

    .sobre-text p a {
        color: var(--primary-dark);
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .ia-note {
        margin-top: 2rem;
        padding: 1.5rem 1.75rem;
        border-radius: var(--radius-md);
        border: 1px solid rgba(8, 186, 156, 0.16);
        background: var(--white);
    }

    .ia-note h3 {
        margin-bottom: 0.75rem;
    }

    /* ================================
       SOBRE PAGE HERO - Upgraded
       ================================ */
    .sobre-hero {
        padding: calc(var(--header-height) + 3rem) 0 4rem;
        position: relative;
        overflow: hidden;
    }

    .sobre-hero-shapes {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
    }

    .sobre-shape {
        position: absolute;
        opacity: 0.12;
    }

    .sobre-shape--1 {
        top: 15%;
        right: 10%;
        width: 50px;
        height: 50px;
        background: linear-gradient(
            135deg,
            var(--primary-color),
            var(--primary-light)
        );
        border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
    }

    .sobre-shape--2 {
        bottom: 25%;
        left: 5%;
        width: 35px;
        height: 35px;
        background: linear-gradient(
            135deg,
            var(--primary-light),
            rgba(8, 186, 156, 0.4)
        );
        border-radius: 50%;
    }

    .sobre-shape--3 {
        top: 50%;
        right: 25%;
        width: 25px;
        height: 25px;
        border: 3px solid var(--primary-light);
        border-radius: 50%;
        background: transparent;
    }

    .sobre-eyebrow {
        display: inline-block;
        width: fit-content;
        background: linear-gradient(
            135deg,
            var(--primary-color),
            var(--primary-dark)
        );
        color: var(--white);
        padding: 0.625rem 1.25rem;
        border-radius: var(--radius-full);
        font-size: 0.9rem;
        font-weight: 500;
        margin-bottom: 1rem;
        box-shadow: 0 4px 15px rgba(8, 186, 156, 0.3);
    }

    .sobre-hero h1 {
        font-size: var(--text-4xl);
        margin-bottom: 1rem;
        position: relative;
        padding-left: 1.25rem;
    }

    .sobre-hero h1::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        width: 4px;
        height: 100%;
        background: linear-gradient(
            180deg,
            var(--primary-color),
            var(--primary-light)
        );
        border-radius: 2px;
    }

    .badge--primary {
        background: linear-gradient(
            135deg,
            var(--primary-color),
            var(--primary-dark)
        );
        color: var(--white);
        box-shadow: 0 2px 8px rgba(8, 186, 156, 0.25);
    }

    /* Como trabalho */
    .approach-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
        list-style: none;
        max-width: 900px;
        margin: 1.75rem auto 0;
        padding: 0;
    }

    .approach-item {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        background: var(--white);
        padding: 1.25rem 1.5rem;
        border-radius: var(--radius-md);
        border-left: 4px solid var(--primary-color);
        box-shadow: var(--shadow-sm);
    }

    .approach-item strong {
        font-size: 1.0625rem;
    }

    .approach-item span {
        color: var(--text-light);
        line-height: 1.6;
    }

    /* Palestras */
    .talks {
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .talks li {
        padding: 0.8rem 0;
        border-top: 1px solid rgba(0, 0, 0, 0.08);
        line-height: 1.5;
    }

    .talks strong {
        display: block;
        font-weight: 600;
    }

    .talks span {
        color: var(--text-light);
        font-size: 0.95rem;
    }

    /* Formação e experiência */
    .history {
        margin: 0;
    }

    .history > div {
        display: grid;
        grid-template-columns: 8.5rem 1fr;
        gap: 1rem;
        padding: 0.8rem 0;
        border-top: 1px solid rgba(0, 0, 0, 0.08);
    }

    .history dt {
        color: var(--primary-dark);
        font-weight: 600;
        font-size: 0.95rem;
    }

    .history dd {
        margin: 0;
        line-height: 1.5;
    }

    .history dd strong {
        display: block;
        font-weight: 600;
    }

    .history dd span {
        color: var(--text-light);
        font-size: 0.95rem;
    }

    .registro {
        padding-top: 1.25rem;
        border-top: 1px solid rgba(0, 0, 0, 0.08);
        color: var(--text-light);
        font-size: 0.95rem;
    }

    @media (max-width: 768px) {
        .sobre-hero {
            padding: calc(var(--header-height) + 1.5rem) 0 2.5rem;
        }

        .sobre-hero h1 {
            font-size: var(--text-3xl);
        }

        .sobre-shape--1 {
            display: none;
        }

        .sobre-hero .hero-image {
            width: fit-content;
            margin: 0 auto;
        }

        .approach-list {
            grid-template-columns: 1fr;
        }

        .history > div {
            grid-template-columns: 1fr;
            gap: 0.15rem;
        }
    }
</style>
