<script lang="ts">
    import "$lib/styles/blog.css";
    import { Section, Button, Breadcrumb, SEO, Pagination, buildWhatsAppUrl, whatsappMessages, schemaIds } from "$lib";
    import { entityNodes } from "$lib/seo/entities";
    import { Phone, Calendar, Clock, ArrowRight } from "lucide-svelte";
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

<section class="blog-hero">
    <div class="container">
        <h1>{category.label}</h1>
        <p>{category.description}</p>
    </div>
</section>

<Section variant="white">
    <div class="blog-grid">
        {#if posts.length === 0}
            <div class="no-results">
                <p>Nenhum artigo encontrado nesta categoria.</p>
            </div>
        {:else}
            {#each posts as post}
                <a href="/{post.categorySlug}/{post.slug}" class="blog-card">
                    <div class="blog-image">
                        <img
                            src={post.image}
                            alt={post.altText || post.title}
                            loading="lazy"
                            width="350"
                            height="233"
                        />
                        <div class="blog-category">{post.categoryLabel}</div>
                    </div>
                    <div class="blog-content">
                        <div class="blog-meta">
                            <span><Calendar size={14} /> {post.dateLabel}</span>
                            <span><Clock size={14} /> {post.readTime}</span>
                        </div>
                        <h2>{post.title}</h2>
                        <p>{post.description}</p>
                        <span class="blog-link">
                            Ler mais <ArrowRight size={16} />
                        </span>
                    </div>
                </a>
            {/each}
        {/if}
    </div>

    <Pagination {pagination} />
</Section>

{#if category.intro?.length}
    <Section variant="light">
        <div class="category-intro">
            <h2>Sobre esta seção</h2>
            {#each category.intro as paragraph}
                <!-- texto fixo do próprio site (constants.ts), com links internos -->
                <p>{@html paragraph}</p>
            {/each}
        </div>
    </Section>
{/if}

<Section variant="gradient">
    <div class="cta-content">
        <h2>Se algo fez sentido, o próximo passo pode ser uma conversa</h2>
        <p>
            Basta me escrever. Combinamos o horário e conversamos com calma no nosso encontro.
        </p>
        <Button
            href={buildWhatsAppUrl(whatsappMessages.default)}
            variant="secondary"
            size="lg"
        >
            <Phone size={20} />
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>

<style>
    .category-intro {
        max-width: 760px;
        margin: 0 auto;
    }
    .category-intro h2 {
        margin-bottom: 1rem;
    }
    .category-intro p {
        margin-bottom: 1rem;
        line-height: 1.7;
    }
</style>
