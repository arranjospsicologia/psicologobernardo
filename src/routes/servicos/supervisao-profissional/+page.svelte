<script lang="ts">
    import { entityNodes } from "$lib/seo/entities";
    import { Section, Breadcrumb, SEO, schemaIds, Foto } from "$lib";

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "WebPage",
                "@id": "https://psicologobernardo.com.br/servicos/supervisao-profissional/#webpage",
                url: "https://psicologobernardo.com.br/servicos/supervisao-profissional/",
                name: "Supervisão Profissional",
                isPartOf: { "@id": schemaIds.website },
                about: { "@id": schemaIds.organization },
            },
        ],
    };
</script>

<SEO
    title="Supervisão para psicólogos na ACP | Bernardo Carielo"
    description="A supervisão clínica para psicólogos com Bernardo Carielo, na Abordagem Centrada na Pessoa, acontece pela Arranjos Psicologia."
    canonical="https://psicologobernardo.com.br/servicos/supervisao-profissional/"
    {jsonLd}
/>

<Breadcrumb
    items={[
        { name: "Início", href: "/" },
        { name: "Serviços", href: "/servicos/" },
        { name: "Supervisão Profissional" },
    ]}
/>

<section class="topo topo--foto">
    <div class="container">
        <div class="topo__texto">
            <h1><b>Supervisão</b> para psicólogos</h1>
            <p>
                Faço supervisão clínica para psicólogos na Abordagem Centrada na Pessoa, individual e em grupo. Esse trabalho acontece pela Arranjos Psicologia, e as informações ficam no site da Arranjos.
            </p>
        </div>
    </div>
    <div class="topo__foto">
        <Foto
            nome="supervisao"
            larguras={[780, 1200, 1800]}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="Mesa de apoio e poltrona do psicólogo, vistas de cima"
            width={1800}
            height={1499}
            prioridade
        />
    </div>
</section>

<Section variant="white">
    <div class="related-links duas">
        <h3>Onde encontrar</h3>
        <ul>
            <li><a href="https://arranjospsicologia.com.br/servicos" target="_blank" rel="noopener">Supervisão, na Arranjos</a></li>
            <li><a href="https://arranjospsicologia.com.br/desafios" target="_blank" rel="noopener">Desafios da Profissão, na Arranjos</a></li>
        </ul>
    </div>
</Section>
