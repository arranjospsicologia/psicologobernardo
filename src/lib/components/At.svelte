<script lang="ts">
	// Texto que ganha peso quando recebe atenção, sem mudar de largura.
	let { texto }: { texto: string } = $props();
</script>

<span class="at" data-t={texto}>{texto}</span>
