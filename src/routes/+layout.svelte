<script lang="ts">
	import "$lib/styles/global.css";
	import { Header, Footer } from "$lib";
	import CookieNotice from "$lib/components/CookieNotice.svelte";
	import WhatsAppFloat from "$lib/components/WhatsAppFloat.svelte";
	import { trackContactClicks } from "$lib/analytics";
	import { onMount } from "svelte";
	import { afterNavigate } from "$app/navigation";
	import { page } from "$app/state";

	let { children } = $props();

	onMount(trackContactClicks);

	// Em links como /pagina/#trecho, o SvelteKit rola sem contar a altura do menu
	// fixo e o título do trecho fica escondido. Aqui a rolagem é refeita com o
	// scroll-padding do CSS.
	afterNavigate(({ to, type }) => {
		const id = to?.url.hash.slice(1);
		if (!id || type === "enter" || type === "popstate") return;
		setTimeout(() => document.getElementById(decodeURIComponent(id))?.scrollIntoView());
	});

	// Rotas "bare" (hubs estilo LinkTree): renderizam isoladas, sem a moldura
	// pesada do site (header/menu/footer). A página gerencia o próprio layout.
	const BARE_ROUTES = ["/links"];
	const isBare = $derived(
		BARE_ROUTES.includes(page.url.pathname.replace(/\/+$/, "") || "/"),
	);
</script>

<svelte:head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />

	<meta name="theme-color" content="#f9ece8" />
	<link rel="manifest" href="/site.webmanifest" />

	<!-- Favicon -->
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
	<link rel="icon" href="/favicon.ico" />
</svelte:head>

{#if isBare}
	{@render children()}
{:else}
	<a class="pular" href="#conteudo">Ir para o conteúdo</a>
	<Header />

	<main id="conteudo">
		{@render children()}
	</main>

	<Footer />

	<WhatsAppFloat />
{/if}

<CookieNotice />
