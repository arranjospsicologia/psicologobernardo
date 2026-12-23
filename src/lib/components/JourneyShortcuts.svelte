<script lang="ts">
    import { ArrowRight } from "lucide-svelte";

    interface ShortcutItem {
        title: string;
        description: string;
        href: string;
        label?: string;
    }

    interface ShortcutFeatureImage {
        src: string;
        alt: string;
        eyebrow?: string;
        caption?: string;
    }

    interface Props {
        title?: string;
        intro?: string;
        items: ShortcutItem[];
        featuredImage?: ShortcutFeatureImage;
        highlights?: string[];
        class?: string;
    }

    let {
        title = "Escolha o caminho mais simples",
        intro = "Veja por onde prefere começar.",
        items,
        featuredImage,
        highlights = [],
        class: className = "",
    }: Props = $props();
</script>

<div class={`journey-shortcuts ${className}`}>
    <div class:journey-shortcuts__shell={true} class:journey-shortcuts__shell--featured={!!featuredImage}>
        <div class="journey-shortcuts__content">
            <div class="journey-shortcuts__header">
                <h2>{title}</h2>
                <p>{intro}</p>
            </div>

            <div class="journey-shortcuts__grid">
                {#each items as item}
                    <a href={item.href} class="journey-card">
                        <span class="journey-card__label">{item.label || "Atalho"}</span>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        <span class="journey-card__cta">
                            Ver mais
                            <ArrowRight size={17} />
                        </span>
                    </a>
                {/each}
            </div>
        </div>

        {#if featuredImage}
            <aside class="journey-shortcuts__aside">
                <div class="journey-shortcuts__media">
                    {#if featuredImage.eyebrow}
                        <span class="journey-shortcuts__eyebrow">{featuredImage.eyebrow}</span>
                    {/if}
                    <img src={featuredImage.src} alt={featuredImage.alt} loading="lazy" />
                    {#if featuredImage.caption}
                        <p class="journey-shortcuts__caption">{featuredImage.caption}</p>
                    {/if}
                </div>

                {#if highlights.length}
                    <ul class="journey-shortcuts__highlights">
                        {#each highlights as highlight}
                            <li>{highlight}</li>
                        {/each}
                    </ul>
                {/if}
            </aside>
        {/if}
    </div>
</div>

