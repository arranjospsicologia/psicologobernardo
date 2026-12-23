<script lang="ts">
	import { page } from "$app/state";

	const naoEncontrada = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{naoEncontrada ? "Página não encontrada" : "Algo deu errado"} | Bernardo Carielo</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="topo">
	<div class="container topo__texto">
		<h1>{#if naoEncontrada}Página <b>não encontrada</b>{:else}Algo <b>deu errado</b>{/if}</h1>
		<p>
			{#if naoEncontrada}
				O endereço pode ter mudado. Você pode voltar ao início ou procurar nos artigos.
			{:else}
				Tente abrir a página de novo em alguns instantes.
			{/if}
		</p>
		<div class="botoes">
			<a href="/" class="btn btn-primary">Ir para o início</a>
			<a href="/artigos/" class="btn btn-outline">Ver os artigos</a>
		</div>
	</div>
</div>
