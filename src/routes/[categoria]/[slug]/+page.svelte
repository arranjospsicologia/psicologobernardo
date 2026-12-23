<script lang="ts">
    import {
        Section,
        Button,
        Breadcrumb,
        SEO,
        buildWhatsAppUrl,
        schemaIds,
        siteProfile,
    } from "$lib";
    import { organizationNode, personNode, websiteNode } from "$lib/seo/entities";
    import { Facebook, Twitter, Linkedin, MessageCircle } from "lucide-svelte";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();

    const post = $derived(data.post);
    const category = $derived(data.category);
    const relatedPosts = $derived(data.relatedPosts);

    // Determines if the post is "local" based on locationScope/neighborhood or tags
    const isLocalContent = $derived(
        !!post.locationScope ||
            !!post.neighborhood ||
            post.tags.some(
                (t) =>
                    t.toLowerCase().includes("vitória") ||
                    t.toLowerCase().includes("jardim da penha"),
            ),
    );

    const tagLabel = (t: string) =>
        t.toLowerCase() === "acp"
            ? "Abordagem Centrada na Pessoa"
            : t.charAt(0).toUpperCase() + t.slice(1);

    // Helper for about items (sem repetições)
    const aboutItems = $derived(
        [
        category.label,
        ...(post.tags
            ? post.tags
                  .filter(
                      (t) =>
                          !t.toLowerCase().includes("vitória") &&
                          !t.toLowerCase().includes("jardim da penha") &&
                          !t.toLowerCase().includes("saúde mental") &&
                          t !== post.categorySlug,
                  )
                  .map(tagLabel)
            : []),
        ]
            .filter(
                (name, i, arr) =>
                    arr.findIndex(
                        (n) => n.toLowerCase() === name.toLowerCase(),
                    ) === i,
            )
            .map((name) => ({ "@type": "Thing", name })),
    );

    const keywordList = $derived(
        (post.tags ?? [])
            .map(tagLabel)
            .filter(
                (name, i, arr) =>
                    arr.findIndex(
                        (n) => n.toLowerCase() === name.toLowerCase(),
                    ) === i,
            ),
    );

    // Schema Generator
    const postSchema = $derived({
        "@context": "https://schema.org",
        "@graph": [
            websiteNode(),
            organizationNode(),
            personNode(),
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Início",
                        item: "https://psicologobernardo.com.br/",
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: category.label,
                        item: `https://psicologobernardo.com.br/${post.categorySlug}/`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: post.title,
                        item: `https://psicologobernardo.com.br/${post.categorySlug}/${post.slug}/`,
                    },
                ],
            },
            {
                "@type": "WebPage",
                "@id": `https://psicologobernardo.com.br/${post.categorySlug}/${post.slug}/#webpage`,
                url: `https://psicologobernardo.com.br/${post.categorySlug}/${post.slug}/`,
                name: `${post.title} - Psicólogo Bernardo`,
                inLanguage: "pt-BR",
                isPartOf: {
                    "@id": schemaIds.website,
                },
                mainEntity: {
                    "@id": `https://psicologobernardo.com.br/${post.categorySlug}/${post.slug}/#article`,
                },
            },
            {
                "@type": "BlogPosting",
                "@id": `https://psicologobernardo.com.br/${post.categorySlug}/${post.slug}/#article`,
                headline: post.title,
                name: post.title,
                description: post.description,
                image: `https://psicologobernardo.com.br${post.image}`,
                datePublished: convertToISO(post.date),
                dateModified: post.lastReviewed
                    ? convertToISO(post.lastReviewed)
                    : convertToISO(post.date),
                author: {
                    "@id": schemaIds.person,
                },
                publisher: {
                    "@id": schemaIds.organization,
                },
                inLanguage: "pt-BR",
                isAccessibleForFree: true,
                articleSection: post.categoryLabel,
                keywords: keywordList,
                audience: {
                    "@type": "Audience",
                    audienceType: "General public",
                },
                ...(isLocalContent
                    ? {
                          contentLocation: {
                              "@type": "Place",
                              name: "Jardim da Penha, Vitória - ES",
                          },
                      }
                    : {}),
                about: aboutItems,
                ...(post.references
                    ? {
                          citation: post.references,
                      }
                    : {}),
            },
            ...(post.faq
                ? [
                      {
                          "@type": "FAQPage",
                          "@id": `https://psicologobernardo.com.br/${post.categorySlug}/${post.slug}/#faq`,
                          mainEntity: post.faq.map((item) => ({
                              "@type": "Question",
                              name: item.question,
                              acceptedAnswer: {
                                  "@type": "Answer",
                                  text: item.answer,
                              },
                          })),
                      },
                  ]
                : []),
        ],
    });

    function convertToISO(dateStr: string): string {
        // If already in ISO format (YYYY-MM-DD), return as-is
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;

        // Simple parser for "DD MMM YYYY" to "YYYY-MM-DD"
        // Portuguese months map
        const months: Record<string, string> = {
            Jan: "01",
            Fev: "02",
            Mar: "03",
            Abr: "04",
            Mai: "05",
            Jun: "06",
            Jul: "07",
            Ago: "08",
            Set: "09",
            Out: "10",
            Nov: "11",
            Dez: "12",
        };
        const parts = dateStr.split(" ");
        if (parts.length !== 3) return dateStr; // Return original instead of today's date

        const day = parts[0].padStart(2, "0");
        const month = months[parts[1]] || "01";
        const year = parts[2];

        return `${year}-${month}-${day}`;
    }

    function formatDateBR(isoDate: string): string {
        const [year, month, day] = isoDate.split("-");
        const months = [
            "Jan",
            "Fev",
            "Mar",
            "Abr",
            "Mai",
            "Jun",
            "Jul",
            "Ago",
            "Set",
            "Out",
            "Nov",
            "Dez",
        ];
        return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year}`;
    }
</script>

<SEO
    title={post.seoTitle ?? `${post.title} - Psicólogo Bernardo`}
    description={post.description}
    canonical={`https://psicologobernardo.com.br/${post.categorySlug}/${post.slug}/`}
    type="article"
    image={`https://psicologobernardo.com.br${post.image}`}
    jsonLd={postSchema}
/>

<Breadcrumb
    generateSchema={false}
    items={[
        { name: "Início", href: "/" },
        { name: category.label, href: `/${post.categorySlug}` },
        {
            name:
                post.title.length > 40
                    ? post.title.substring(0, 40) + "..."
                    : post.title,
        },
    ]}
/>

<section class="topo post-hero">
    <div class="container">
        <div class="post-header">
            <p class="rotulo">{post.categoryLabel}</p>
            <h1>{post.title}</h1>
            <div class="post-meta">
                <span>{post.dateLabel}</span>
                <span>{post.readTime}</span>
                {#if post.lastReviewed}
                    <span title="Revisão Clínica"
                        >Revisado: {formatDateBR(
                            post.lastReviewed,
                        )}</span
                    >
                {/if}
            </div>
            <p class="post-byline">
                Escrito e revisado por
                <a href="/sobre" rel="author">
                    {siteProfile.personName}
                </a>
                <span class="byline-crp">Psicólogo · CRP 16/5527</span>
            </p>
        </div>
        <div class="post-image">
            <img
                src={post.image}
                alt={post.altText || post.title}
                fetchpriority="high"
                width="800"
                height="450"
            />
        </div>
    </div>
</section>

<Section variant="white">
    <div class="post-content">
        {#if post.summaryQuestion && post.summaryAnswer}
            <section class="post-summary" aria-label="Resposta direta">
                <h2 class="post-summary__question">{post.summaryQuestion}</h2>
                <p class="post-summary__answer">{post.summaryAnswer}</p>
            </section>
        {/if}

        {@html post.htmlContent}

        {#if post.faq && post.faq.length > 0}
            <section id="faq">
                <h2>Perguntas Frequentes</h2>
                {#each post.faq as item}
                    <div class="faq-item">
                        <h3>{item.question}</h3>
                        <p>{item.answer}</p>
                    </div>
                {/each}
            </section>
        {/if}

        {#if post.references && post.references.length > 0}
            <section id="referencias" class="references-section">
                <h3>Referências Bibliográficas</h3>
                <ul>
                    {#each post.references as ref}
                        <li>{ref}</li>
                    {/each}
                </ul>
            </section>
        {/if}
    </div>

    <div class="post-footer">
        <div class="post-tags">
            <strong>Tags:</strong>
            {#each post.tags as tag}
                <span class="tag">{tag}</span>
            {/each}
        </div>

        <div class="post-share">
            <strong>Compartilhar:</strong>
            <a
                href="https://api.whatsapp.com/send?text={encodeURIComponent(
                    post.title +
                        ' - ' +
                        'https://psicologobernardo.com.br/' +
                        post.categorySlug +
                        '/' +
                        post.slug +
                        '/',
                )}"
                target="_blank"
                rel="noopener"
                aria-label="Compartilhar no WhatsApp"
                class="share-whatsapp"
            >
                <MessageCircle size={18} />
            </a>
            <a
                href="https://www.facebook.com/sharer/sharer.php?u=https://psicologobernardo.com.br/{post.categorySlug}/{post.slug}/"
                target="_blank"
                rel="noopener"
                aria-label="Compartilhar no Facebook"
            >
                <Facebook size={18} />
            </a>
            <a
                href="https://twitter.com/intent/tweet?url=https://psicologobernardo.com.br/{post.categorySlug}/{post.slug}/&text={encodeURIComponent(
                    post.title,
                )}"
                target="_blank"
                rel="noopener"
                aria-label="Compartilhar no Twitter"
            >
                <Twitter size={18} />
            </a>
            <a
                href="https://www.linkedin.com/sharing/share-offsite/?url=https://psicologobernardo.com.br/{post.categorySlug}/{post.slug}/"
                target="_blank"
                rel="noopener"
                aria-label="Compartilhar no LinkedIn"
            >
                <Linkedin size={18} />
            </a>
        </div>
    </div>

    <div class="author-bio">
        <img
            src="/images/bernardo-avatar.jpg"
            alt="Bernardo Carielo"
            class="author-avatar"
            width="100"
            height="100"
        />
        <div class="author-info">
            <div class="author-header">
                <h3>Bernardo Carielo</h3>
                <span class="author-crp">Psicólogo · CRP 16/5527</span>
            </div>
            <p class="author-description">
                Psicólogo clínico formado pela UFES em 2017, com formação na
                Abordagem Centrada na Pessoa pelo <a
                    href="https://encontroacp.com.br"
                    target="_blank"
                    rel="noopener noreferrer">EncontroACP</a
                >, sempre em formação continuada. Coordenador da Roda de
                Conversa Terapêutica Entre Homens EncontroACP e fundador da
                <a
                    href="https://arranjospsicologia.com.br"
                    target="_blank"
                    rel="noopener noreferrer">Arranjos Psicologia</a
                >. Atende em Vitória (Jardim da Penha) e Online, oferecendo um
                espaço de acolhimento ético e humanizado.
            </p>
            <div class="author-actions">
                <Button
                    href={buildWhatsAppUrl(
                        "Olá, Bernardo. Li um artigo no seu site e gostaria de saber sobre horários para psicoterapia.",
                    )}
                    variant="primary"
                >
                    Conversar
                </Button>
                {#if isLocalContent}
                    <Button
                        href={siteProfile.externalLinks.googleMapsPlace}
                        variant="outline"
                       
                        target="_blank"
                    >
                        Como Chegar
                    </Button>
                {/if}
            </div>
        </div>
    </div>
</Section>

{#if relatedPosts.length > 0}
    <Section variant="beige">
        <div class="duas">
            <h2>Artigos <b>Relacionados</b></h2>
            <div class="artigos-lista">
                {#each relatedPosts as relatedPost (relatedPost.slug)}
                    <article class="linha-artigo">
                        <a href="/{relatedPost.categorySlug}/{relatedPost.slug}/">
                            <div>
                                <h3>{relatedPost.title}</h3>
                                <p>{relatedPost.description}</p>
                            </div>
                            <div class="linha-artigo__meta">
                                <span>{relatedPost.categoryLabel}</span>
                            </div>
                        </a>
                    </article>
                {/each}
            </div>
        </div>
    </Section>
{/if}

<Section variant="gradient">
    <div class="cta-content">
        <h2>Se algo deste texto ressoou, o próximo passo pode ser <b class="sub">uma conversa</b></h2>
        <p>
            Basta me escrever. Combinamos o horário e conversamos com calma no nosso encontro.
        </p>
        <Button
            href={buildWhatsAppUrl(
                `Olá, Bernardo. Li o artigo "${post.title}" no seu site e gostaria de saber sobre horários para psicoterapia.`,
            )}
            variant="secondary"
        >
            Falar pelo WhatsApp
        </Button>
    </div>
</Section>
