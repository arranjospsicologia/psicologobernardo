<script lang="ts">
    import type { PaginationInfo } from "$lib/server/blog/types";

    let { pagination }: { pagination: PaginationInfo } = $props();
</script>

{#if pagination.totalPages > 1}
    <nav class="pagination" aria-label="Paginação">
        {#if pagination.hasPrev && pagination.prevUrl}
            <a href={pagination.prevUrl} class="lk" aria-label="Página anterior">
                Anterior
            </a>
        {:else}
            <span class="disabled">
                Anterior
            </span>
        {/if}

        <span class="pagination-info">
            Página {pagination.currentPage} de {pagination.totalPages}
        </span>

        {#if pagination.hasNext && pagination.nextUrl}
            <a href={pagination.nextUrl} class="lk" aria-label="Próxima página">
                Próxima
            </a>
        {:else}
            <span class="disabled">
                Próxima
            </span>
        {/if}
    </nav>
{/if}
