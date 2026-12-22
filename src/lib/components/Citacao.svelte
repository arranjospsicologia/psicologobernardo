<script lang="ts">
    // Citação literal, com fonte conferida. No máximo uma por página.
    interface Props {
        texto: string;
        autor: string;
        obra: string;
        /** Capítulo, ano, página: complemento da fonte, depois do título da obra. */
        detalhe?: string;
    }

    let { texto, autor, obra, detalhe }: Props = $props();
</script>

<figure class="citacao">
    <blockquote>“{texto}”</blockquote>
    <figcaption>{autor}, em <cite>{obra}</cite>{#if detalhe}, {detalhe}{/if}</figcaption>
</figure>

<style>
    .citacao {
        max-width: 640px;
        margin: 2rem auto;
        padding-left: 1.5rem;
        border-left: 4px solid var(--primary-color);
        text-align: left;
    }

    .citacao blockquote {
        margin: 0;
        font-size: 1.15rem;
        font-style: italic;
        line-height: 1.7;
    }

    .citacao figcaption {
        margin-top: 0.75rem;
        font-size: 0.9rem;
        color: var(--text-light);
    }
</style>
