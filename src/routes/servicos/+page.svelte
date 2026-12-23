<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import { Breadcrumb, Button, SEO, Section, Foto, At } from "$lib";
    import { buildWhatsAppUrl, schemaIds, siteProfile } from "$lib/data/siteProfile";
    import { primaryServiceItems, serviceNavItems } from "$lib/data/siteNavigation";

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/#webpage",
                url: "https://psicologobernardo.com.br/servicos/",
                name: "Serviços de psicologia em Vitória e online",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                about: {
                    "@id": schemaIds.organization,
                },
            },
            {
                "@type": "ItemList",
                "@id": "https://psicologobernardo.com.br/servicos/#list",
                itemListElement: serviceNavItems.map((item, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: item.name,
                    url: `${siteProfile.siteUrl}${item.href}`,
                })),
            },
        ],
    };
</script>

<SEO
    title="Serviços de Psicologia em Vitória ES | Bernardo Carielo"
    description="Conheça os serviços de psicologia oferecidos por Bernardo Carielo em Vitória ES e online, com destaque para psicoterapia individual e terapia de casal."
    canonical="https://psicologobernardo.com.br/servicos/"
    {jsonLd}
/>

<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Serviços" }]} />

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Serviços de psicologia</b> em Vitória e online</h1>
            <p>
                Ofereço diferentes caminhos de cuidado clínico, todos baseados na escuta atenta e na
                presença humana. Seja na terapia individual ou de casal, o foco é construir um espaço
                seguro para o seu desenvolvimento.
            </p>
            <div class="botoes">
                <Button
                    href={buildWhatsAppUrl("Olá, Bernardo. Vi seu site e gostaria de saber qual atendimento faz mais sentido para mim.")}
                    variant="primary"
                >
                    Conversar pelo WhatsApp
                </Button>
                <Button href="/psicologo-vitoria-es/psicologo-jardim-da-penha/" variant="outline">
                    Ver atendimento em Vitória
                </Button>
            </div>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="relacionamento"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Sofá do consultório com almofadas e uma manta"
            width={1800}
            height={1460}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <div class="conversa">
        <p class="lead-paragraph">
            Se você está buscando um psicólogo em Vitória, a forma mais simples de decidir por onde
            começar é pensar na natureza da sua demanda. Quando a questão é sua história, seus
            sentimentos, sua rotina ou seus relacionamentos, a porta principal costuma ser a
            <a href="/servicos/psicoterapia-individual/">psicoterapia individual</a>.
        </p>
    </div>
</Section>

<Section variant="white">
    <div class="duas">
        <div class="section-header">
        <h2>Serviços <b>principais</b></h2>
        <p>Hierarquia clara para facilitar a escolha e fortalecer as páginas comerciais certas.</p>
    </div>
        <ul class="linhas">
        {#each primaryServiceItems as item}
            <li>
                <a href={item.href} class="linhas__link">
                    <h3><At texto={item.name} /></h3>
                    <p>{item.description}</p>
                </a>
            </li>
        {/each}
        </ul>
    </div>
</Section>

<Section variant="white">
    <div class="duas">
        <div class="section-header">
        <h2>Outros <b>atendimentos</b></h2>
        <p>Serviços específicos, sem competir com a psicoterapia individual como eixo principal.</p>
    </div>
        <ul class="linhas">
        {#each serviceNavItems.slice(3) as item}
            <li>
                <a href={item.href} class="linhas__link">
                    <h3><At texto={item.name} /></h3>
                    <p>{item.description}</p>
                </a>
            </li>
        {/each}
        </ul>
    </div>
</Section>

<Section variant="beige">
    <div class="related-links duas">
        <h3>Como decidir por onde começar</h3>
        <ul>
            <li>
                <a href="/servicos/psicoterapia-individual/"
                    >Quero um espaço para trabalhar minhas questões de forma individual</a
                >
            </li>
            <li>
                <a href="/servicos/terapia-de-casal/"
                    >A principal demanda envolve a relação e precisa ser olhada em conjunto</a
                >
            </li>
            <li>
                <a href="/experiencia/"
                    >Ainda não sei o tipo de serviço, mas reconheço a dor ou o contexto em que estou</a
                >
            </li>
        </ul>
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2>Não sabe <b class="sub">qual atendimento</b> escolher?</h2>
        <p>
            Basta me escrever. Vemos juntos qual formato faz mais sentido e combinamos o horário.
        </p>
        <Button
            href={buildWhatsAppUrl("Olá, Bernardo. Vi seu site e gostaria de saber qual atendimento faz mais sentido para mim.")}
            variant="secondary"
        >
            Falar no WhatsApp
        </Button>
    </div>
</Section>
