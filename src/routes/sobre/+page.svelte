<script lang="ts">
    import { organizationNode, personFullNode, websiteNode } from "$lib/seo/entities";
    import {
        Citacao,
        Section,
        Button,
        Breadcrumb,
        SEO,
        buildWhatsAppUrl,
        whatsappMessages,
        schemaIds,
        siteProfile,
        Foto,
    } from "$lib";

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

    const experience = [
        { when: "2018 até hoje", what: "Psicoterapeuta e responsável técnico", where: "Arranjos Psicologia" },
        { when: "2025 até hoje", what: "Facilitação do Desafios da Profissão, encontro mensal de psicólogos", where: "Arranjos Psicologia" },
        { when: "2022 até hoje", what: "Coordenação da Roda de Conversa Terapêutica Entre Homens", where: "EncontroACP" },
        { when: "2016 a 2017", what: "Coordenação de grupo e atendimento clínico", where: "Serviço de Atenção Psicológica ao Graduando, UFES" },
    ];

    const education = [
        { when: "2023 até hoje", what: "Formação continuada em clínica na ACP", where: "EncontroACP" },
        { when: "2022", what: "Formação em prática da psicologia clínica na ACP", where: "EncontroACP" },
        { when: "2021", what: "Formação na ACP", where: "EncontroACP" },
        { when: "2017 a 2018", what: "Formação em psicologia clínica na ACP (interrompida)", where: "Areté" },
        { when: "2017", what: "Graduação em Psicologia", where: "Universidade Federal do Espírito Santo (UFES)" },
        { when: "2017", what: "Curso de introdução à ludoterapia", where: "Areté" },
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
/>

<!-- Breadcrumb -->
<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Sobre" }]} />

<!-- Topo -->
<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <p class="rotulo">Psicólogo em Vitória ES</p>
            <h1>Sobre <b>Bernardo Carielo</b></h1>
            <p>
                Sou psicólogo clínico, formado pela UFES, e trabalho com a
                <strong>Abordagem Centrada na Pessoa</strong>. Atendo adultos em Jardim da Penha, em
                frente à UFES, e online.
            </p>
            <div class="fatinhos fatinhos--numeros quadro">
                <p>CRP <b>{siteProfile.crp.replace("CRP ", "")}</b></p>
                <p>Na clínica desde <b>2016</b></p>
            </div>
        </div>
    </div>
    <div class="topo__foto topo__foto--rosto">
        <Foto
            nome="bernardo"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Psicólogo Bernardo Carielo, clínico em Vitória ES"
            width={1800}
            height={2064}
            prioridade
        />
    </div>
</section>

<!-- Trajetória -->
<Section variant="white" id="trajetoria">
    <div class="duas">
        <h2>Minha <b>trajetória</b></h2>
        <div class="texto">
            <p>
                Sou psicólogo clínico em Vitória. Atendo desde 2016 e sou responsável técnico na
                <a href={siteProfile.externalLinks.arranjos} target="_blank" rel="noopener">Arranjos Psicologia</a>,
                em Jardim da Penha, desde 2018. Trabalho com a Abordagem Centrada na Pessoa, de Carl
                Rogers, e hoje também coordeno eventos de aprendizado para psicólogos da abordagem.
            </p>
            <p>
                Me considero uma pessoa de muitos interesses. Sinto que, quando preciso, descubro
                maneiras de facilitar a minha vida, sem receio de aprender sobre assuntos complexos.
                Acabo ocupando mais tempo do que devia automatizando tarefas. E não me apego ao que já
                fiz: acho que me divirto planejando algo e começando de novo.
            </p>
            <p>
                Acredito que o medo é uma das coisas que nos impedem de aprender e de olhar para os
                desafios. A psicoterapia é, para mim, um espaço onde podemos olhar para eles sem medo e
                nos abrir para mudanças. Na minha abordagem, há um princípio chamado congruência: aquilo
                que você sente do lado de dentro é o que deve aparecer do lado de fora. É porque sou
                aberto assim na minha vida que posso ser também na terapia.
            </p>
        </div>
    </div>
</Section>

<!-- Como trabalho -->
<Section variant="beige" id="abordagem">
    <div class="duas">
        <h2>Como <b>trabalho</b></h2>
        <div class="texto">
            <p class="frase">
                Acredito que cada pessoa pode encontrar <b class="sub">caminhos próprios</b> quando é escutada com
                <b>presença e consideração genuínas.</b>
            </p>
            <Citacao
                texto="[...] creio que a compreensão profunda é a dádiva mais preciosa que podemos oferecer ao outro."
                autor="Carl Rogers"
                obra="A pessoa como centro"
                detalhe="1977, p. 87"
            />
            <ul class="colunas principios">
                {#each approachItems as item}
                    <li>
                        <strong>{item.title}</strong>
                        <span>{item.desc}</span>
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</Section>

<!-- Quem atendo -->
<Section variant="white" id="para-quem">
    <div class="duas">
        <h2>Quem <b>atendo</b></h2>
        <div class="texto">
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
                gênero. Atendo ainda <a href="/servicos/terapia-de-casal/">casais</a>. Se o que
                você vive não está aqui, me escreva mesmo assim.
            </p>
            <p>As sessões podem ser em português ou em inglês.</p>
        </div>
    </div>
</Section>

<!-- Grupos -->
<Section variant="white" id="grupos">
    <div class="duas">
        <h2>O que vivo <b>nos grupos</b></h2>
        <div class="texto">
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
                A Entre Homens acontece pelo EncontroACP, e os outros grupos, pela Arranjos.
                <a href={siteProfile.externalLinks.arranjosProjects} target="_blank" rel="noopener"
                    >Ver os grupos e projetos</a
                >.
            </p>
        </div>
    </div>
</Section>

<!-- Experiência e formação -->
<Section variant="white" id="formacao">
    <div class="duas">
        <h2>Experiência <b>e formação</b></h2>
        <div class="texto">
            {#each [{ title: "Experiência", items: experience }, { title: "Formação", items: education }] as part}
                <h3 class="history-title">{part.title}</h3>
                <dl class="history">
                    {#each part.items as item}
                        <div>
                            <dt>{item.when}</dt>
                            <dd>
                                <strong>{item.what}</strong>
                                <span>{item.where}</span>
                            </dd>
                        </div>
                    {/each}
                </dl>
            {/each}
            <p class="registro">
                {siteProfile.fullName}, {siteProfile.crp}. Trabalho sob o Código de Ética do psicólogo, com
                sigilo e respeito à sua autonomia. Quando outro cuidado for necessário, converso com você
                sobre um encaminhamento.
            </p>
        </div>
    </div>
</Section>

<!-- Palestras, estudo e IA -->
<Section variant="white" id="palestras">
    <div class="duas">
        <h2>Palestras <b>e estudo</b></h2>
        <div class="texto">
            <ul class="linhas talks">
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
    </div>
</Section>

<!-- CTA -->
<Section variant="gradient" id="cta">
    <div class="cta-content">
        <h2 class="curto">Vamos <b class="sub">conversar?</b></h2>
        <p>Basta me escrever. Combinamos o horário e conversamos com calma no nosso encontro.</p>
        <Button href={buildWhatsAppUrl(whatsappMessages.default)} variant="secondary">
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>

<style>
    .frase {
        font-size: clamp(1.7rem, 3vw, 2.75rem);
        font-weight: 300;
        letter-spacing: -0.032em;
        line-height: 1.16;
        text-wrap: pretty;
    }

    .principios {
        margin-top: clamp(40px, 4.4vw, 64px);
    }

    .texto .principios > li {
        margin: 0;
        padding-left: 0;
    }

    .texto .principios > li::before {
        content: none;
    }

    .principios strong,
    .principios span,
    .talks strong,
    .talks span,
    .history strong,
    .history span {
        display: block;
    }

    .principios span,
    .talks span,
    .history span,
    .history dt {
        color: var(--tinta-2);
    }

    .principios span {
        margin-top: 0.4rem;
    }

    .talks li {
        padding-block: 1.1rem;
    }

    .history > div {
        display: grid;
        grid-template-columns: 10rem minmax(0, 1fr);
        gap: 2px 24px;
        padding-block: 1.1rem;
        border-top: 1px solid var(--fio);
    }

    .history-title {
        margin-bottom: 1rem;
    }

    .history + .history-title {
        margin-top: 2.6rem;
    }

    .registro {
        margin-top: 1.6rem;
    }

    .ia-note {
        margin-top: 2.6rem;
    }

    @media (max-width: 760px) {
        .history > div {
            grid-template-columns: 1fr;
        }
    }
</style>
