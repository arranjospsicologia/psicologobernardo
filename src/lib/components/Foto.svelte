<script lang="ts">
	// Fotos de /static/images/site, salvas como nome-largura.avif e .webp.
	interface Recorte {
		nome: string;
		larguras: number[];
		/** Vale até esta largura de tela, em px. */
		ate: number;
		sizes?: string;
	}

	interface Props {
		nome: string;
		larguras: number[];
		sizes: string;
		alt: string;
		width: number;
		height: number;
		/** Outro recorte da foto para telas menores. */
		menor?: Recorte;
		/** Foto do topo da página: carrega antes de tudo. */
		prioridade?: boolean;
	}

	let { nome, larguras, sizes, alt, width, height, menor, prioridade = false }: Props = $props();

	const lista = (n: string, ls: number[], tipo: string) =>
		ls.map((l) => `/images/site/${n}-${l}.${tipo} ${l}w`).join(", ");
</script>

<svelte:head>
	{#if prioridade}
		{#if menor}
			<link
				rel="preload"
				as="image"
				type="image/avif"
				media="(max-width: {menor.ate}px)"
				imagesrcset={lista(menor.nome, menor.larguras, "avif")}
				imagesizes={menor.sizes ?? "100vw"}
				fetchpriority="high"
			/>
		{/if}
		<link
			rel="preload"
			as="image"
			type="image/avif"
			media={menor ? `(min-width: ${menor.ate + 1}px)` : undefined}
			imagesrcset={lista(nome, larguras, "avif")}
			imagesizes={sizes}
			fetchpriority="high"
		/>
	{/if}
</svelte:head>

<picture>
	{#if menor}
		<source
			media="(max-width: {menor.ate}px)"
			type="image/avif"
			srcset={lista(menor.nome, menor.larguras, "avif")}
			sizes={menor.sizes ?? "100vw"}
		/>
		<source
			media="(max-width: {menor.ate}px)"
			srcset={lista(menor.nome, menor.larguras, "webp")}
			sizes={menor.sizes ?? "100vw"}
		/>
	{/if}
	<source type="image/avif" srcset={lista(nome, larguras, "avif")} {sizes} />
	<img
		loading={prioridade ? "eager" : "lazy"}
		decoding={prioridade ? undefined : "async"}
		fetchpriority={prioridade ? "high" : undefined}
		src="/images/site/{nome}-{larguras[0]}.webp"
		srcset={lista(nome, larguras, "webp")}
		{sizes}
		{alt}
		{width}
		{height}
	/>
</picture>
