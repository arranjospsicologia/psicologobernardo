<script lang="ts">
	import "$lib/styles/global.css";
	import "$lib/styles/animations.css";
	import { Header, Footer } from "$lib";
	import CookieNotice from "$lib/components/CookieNotice.svelte";
	import WhatsAppFloat from "$lib/components/WhatsAppFloat.svelte";
	import { trackContactClicks } from "$lib/analytics";
	import { onMount } from "svelte";
	import { page } from "$app/state";

	let { children } = $props();

	onMount(trackContactClicks);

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

	<meta name="theme-color" content="#0b7d77" />
	<link rel="manifest" href="/site.webmanifest" />

	<!-- Favicon -->
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
	<link rel="icon" href="/favicon.ico" />
</svelte:head>

{#if isBare}
	{@render children()}
{:else}
	<Header />

	<main>
		{@render children()}
	</main>

	<Footer />

	<WhatsAppFloat />
{/if}

<CookieNotice />
