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
