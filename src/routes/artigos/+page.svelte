<script lang="ts">
    import BuscaArtigos from "$lib/components/BuscaArtigos.svelte";
    import { Section, Button, Breadcrumb, SEO, Pagination, At } from "$lib";
    import { buildWhatsAppUrl, schemaIds } from "$lib/data/siteProfile";
    import { entityNodes } from "$lib/seo/entities";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();

    const posts = $derived(data.posts);
    const pagination = $derived(data.pagination);
    const categories = $derived(data.categories);

    const blogSchema = {
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "CollectionPage",
                "@id": "https://psicologobernardo.com.br/artigos/#webpage",
                name: "Artigos - Psicólogo Bernardo",
                description:
                    "Reflexões, dicas e conteúdos sobre saúde mental e psicologia",
                url: "https://psicologobernardo.com.br/artigos/",
                inLanguage: "pt-BR",
                isPartOf: { "@id": schemaIds.website },
                about: { "@id": schemaIds.organization },
                author: { "@id": schemaIds.person },
            },
        ],
    };
</script>

<SEO
    title="Artigos - Psicólogo Bernardo | Bernardo Carielo"
    description="Artigos sobre saúde mental, psicologia e bem-estar por Bernardo Carielo, psicólogo em Vitória/ES - CRP 16/5527"
    canonical="https://psicologobernardo.com.br/artigos/"
    jsonLd={blogSchema}
/>

<!-- Breadcrumb -->
<Breadcrumb items={[{ name: "Início", href: "/" }, { name: "Artigos" }]} />

<section class="topo">
    <div class="container topo__texto">
        <h1><b>Artigos</b></h1>
        <p>
            Reflexões sobre terapia, saúde emocional e vida cotidiana — escritas por
            <strong>Bernardo Carielo</strong>, psicólogo em Vitória ES.
        </p>
        <nav class="temas-artigos" aria-labelledby="explore-por-tema">
            <h2 id="explore-por-tema">Explore por tema</h2>
            {#each categories as cat}
                <a href="/{cat.slug}/"
                    ><At texto={cat.label} /> <span class="conta">{cat.postCount}</span></a
                >
            {/each}
        </nav>
    </div>
</section>

<Section variant="white">
    <div class="artigos-busca">
    <BuscaArtigos descricoes>
    <div class="artigos-lista">
        {#each posts as post (post.slug)}
            <article class="linha-artigo">
                <a href="/{post.categorySlug}/{post.slug}/">
                    <div>
                        <h2>{post.title}</h2>
                        <p>{post.description}</p>
                    </div>
                    <div class="linha-artigo__meta">
                        <span>{post.categoryLabel}</span>
                        <span>{post.dateLabel}</span>
                        <span>{post.readTime}</span>
                    </div>
                </a>
            </article>
        {/each}
    </div>

    <Pagination {pagination} />

    </BuscaArtigos>
    </div>
</Section>

<Section variant="gradient">
    <div class="cta-content">
        <h2>Quando fizer sentido, <b>o primeiro passo pode ser <span class="sub">simples</span></b></h2>
        <p>
            Se algum texto aqui se aproximou do que você vive, basta me escrever. Combinamos o horário e o formato, presencial em <strong>Vitória ES</strong> ou <strong>online</strong>.
        </p>
        <Button
            href={buildWhatsAppUrl("Olá, Bernardo. Li um artigo no seu site e gostaria de saber sobre horários para psicoterapia.")}
            variant="secondary"
        >
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>
