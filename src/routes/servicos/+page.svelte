<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import { Breadcrumb, Button, SEO, Section, Foto, At } from "$lib";
    import { buildWhatsAppUrl, schemaIds, siteProfile } from "$lib/data/siteProfile";
    import { serviceNavItems } from "$lib/data/siteNavigation";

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
    description="Psicoterapia individual, terapia de casal e terapia online com o psicólogo Bernardo Carielo, em Jardim da Penha, Vitória ES. Veja por onde começar."
    canonical="https://psicologobernardo.com.br/servicos/"
    {jsonLd}
/>

<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Serviços" }]} />

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Serviços de psicologia</b> em Vitória e online</h1>
            <p>
                Atendo adultos e casais, no consultório em Jardim da Penha e online. A maior parte do
                meu trabalho é a psicoterapia individual.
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
        <h2>Por onde começar</h2>
        <p>
            Se o que pesa é a sua história, o trabalho, uma decisão ou o que você sente, a
            <a href="/servicos/psicoterapia-individual/">psicoterapia individual</a> costuma ser o começo. Isso vale também quando o assunto é uma relação e você quer
            falar dela sozinho.
        </p>
        <p>
            Se a relação é o assunto e os dois estão de acordo em conversar sobre ela, veja a
            <a href="/servicos/terapia-de-casal/">terapia de casal</a>.
        </p>
        <p>Você não precisa decidir sozinho se tiver dúvidas. Podemos ver isso juntos.</p>
    </div>
</Section>

<Section variant="white">
    <div class="duas">
        <div class="section-header">
        <h2>Os <b>atendimentos</b></h2>
    </div>
        <ul class="linhas">
        {#each serviceNavItems as item}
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
        <h3>Veja também</h3>
        <ul>
            <li><a href="/experiencia/">Ansiedade, relacionamentos e outros temas</a></li>
            <li><a href="/psicologo-vitoria-es/psicologo-jardim-da-penha/">Consultório em Jardim da Penha</a></li>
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
