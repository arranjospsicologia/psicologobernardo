<script lang="ts">
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        Pagination,
        buildWhatsAppUrl,
        whatsappMessages,
    } from "$lib";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();

    const category = $derived(data.category);
    const posts = $derived(data.posts);
    const pagination = $derived(data.pagination);
    const seo = $derived(data.seo);
    const page = $derived(pagination.currentPage);
</script>

<SEO
    title={seo.title}
    description={seo.description}
    canonical={seo.canonical}
/>

<Breadcrumb items={seo.breadcrumbs} />

<section class="topo">
    <div class="container topo__texto">
        <h1><b>{category.label}</b> — Página {page}</h1>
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
