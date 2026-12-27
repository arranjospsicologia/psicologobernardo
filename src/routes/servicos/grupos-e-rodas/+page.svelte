<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import { Section, Breadcrumb, SEO, schemaIds, Foto } from "$lib";

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/grupos-e-rodas/#webpage",
                url: "https://psicologobernardo.com.br/servicos/grupos-e-rodas/",
                name: "Grupos e Rodas",
                isPartOf: { "@id": schemaIds.website },
                about: { "@id": schemaIds.organization },
            },
        ],
    };
</script>

<SEO
    title="Grupos e Rodas de Conversa | Bernardo Carielo"
    description="Os grupos e rodas de conversa que Bernardo Carielo coordena, no EncontroACP e na Arranjos Psicologia, e onde encontrar cada um."
    canonical="https://psicologobernardo.com.br/servicos/grupos-e-rodas/"
    {jsonLd}
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Grupos e Rodas" },
    ]}
/>

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Grupos e Rodas</b> de Conversa</h1>
            <p>
                Coordeno a Roda de Conversa Terapêutica Entre Homens, do EncontroACP, só para homens. Na Arranjos Psicologia, facilito a Roda de Conversa sobre Masculinidades, para homens e mulheres, e o Desafios da Profissão, para psicólogos. As datas e as inscrições ficam nas páginas de cada grupo.
            </p>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="grupos"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Pufes e uma planta em uma parede clara do consultório"
            width={1800}
            height={1500}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <div class="related-links duas">
        <h3>Onde encontrar</h3>
        <ul>
            <li><a href="https://encontroacp.com.br/entrehomens/" target="_blank" rel="noopener">Entre Homens, no EncontroACP</a></li>
            <li><a href="https://arranjospsicologia.com.br/masculinidades" target="_blank" rel="noopener">Masculinidades, na Arranjos</a></li>
            <li><a href="https://arranjospsicologia.com.br/desafios" target="_blank" rel="noopener">Desafios da Profissão, na Arranjos</a></li>
            <li><a href="/servicos/psicoterapia-individual/">Psicoterapia individual</a></li>
        </ul>
    </div>
</Section>
