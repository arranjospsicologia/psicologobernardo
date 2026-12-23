<script lang="ts">
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        Pagination,
        buildWhatsAppUrl,
        whatsappMessages,
        schemaIds,
    } from "$lib";
    import { entityNodes } from "$lib/seo/entities";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();

    const category = $derived(data.category);
    const posts = $derived(data.posts);
    const pagination = $derived(data.pagination);

    const pageSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            ...entityNodes(),
            {
                "@type": "CollectionPage",
                "@id": `https://psicologobernardo.com.br/${category.slug}/#webpage`,
                name: `${category.label} - Psicólogo Bernardo`,
                description: category.description,
                url: `https://psicologobernardo.com.br/${category.slug}/`,
                inLanguage: "pt-BR",
                isPartOf: { "@id": schemaIds.website },
                about: { "@id": schemaIds.organization },
                author: { "@id": schemaIds.person },
            },
        ],
    });
</script>

<SEO
    title={`${category.label} - Artigos | Psicólogo Bernardo`}
    description={category.description}
    canonical={`https://psicologobernardo.com.br/${category.slug}/`}
    jsonLd={pageSchema}
/>

<Breadcrumb items={[{ name: "Início", href: "/" }, { name: category.label }]} />

<section class="topo">
    <div class="container topo__texto">
        <h1><b>{category.label}</b></h1>
        <p>{category.description}</p>
    </div>
</section>

<Section variant="white">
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
</Section>

{#if category.intro?.length}
    <Section variant="beige">
        <div class="duas">
            <h2>Sobre <b>esta seção</b></h2>
            <div class="texto">
                {#each category.intro as paragraph}
                    <!-- texto fixo do próprio site (constants.ts), com links internos -->
                    <p>{@html paragraph}</p>
                {/each}
            </div>
        </div>
    </Section>
{/if}

<Section variant="gradient">
    <div class="cta-content">
        <h2>Se algo fez sentido, o próximo passo pode ser <b class="sub">uma conversa</b></h2>
        <p>
            Basta me escrever. Combinamos o horário e conversamos com calma no nosso encontro.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.default)}
            variant="secondary"
        >
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>
