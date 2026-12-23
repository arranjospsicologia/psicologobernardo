<script lang="ts">
	import { onMount } from "svelte";
	import { afterNavigate } from "$app/navigation";
	import { page } from "$app/state";
	import { buildWhatsAppUrl, whatsappMessages } from "$lib/data/siteProfile";

	// Páginas em que a pessoa procura outro serviço.
	const MESSAGES: Record<string, string> = {
		"/servicos/terapia-de-casal": whatsappMessages.couple,
		"/servicos/terapia-online": whatsappMessages.online,
		"/servicos/supervisao-profissional": whatsappMessages.supervision,
		"/servicos/grupos-e-rodas": whatsappMessages.groups,
		"/servicos/laudos-psicologicos": whatsappMessages.reports,
	};

	const message = $derived(
		MESSAGES[page.url.pathname.replace(/\/+$/, "")] ?? whatsappMessages.default,
	);

	// No artigo a leitura vem primeiro: a barra não aparece.
	const reading = $derived(page.route.id === "/[categoria]/[slug]");

	// Só aparece depois que a pessoa começa a rolar, e quando nenhum outro
	// convite está na tela.
	let covered = $state(true);
	let scrolled = $state(false);
	const hidden = $derived(covered || !scrolled);
	let watcher: IntersectionObserver | undefined;

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 160);
		onScroll();
		addEventListener("scroll", onScroll, { passive: true });
		return () => {
			removeEventListener("scroll", onScroll);
			watcher?.disconnect();
		};
	});

	afterNavigate(() => {
		watcher?.disconnect();
		covered = true;
		const seen = new Set<Element>();
		watcher = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) seen.add(entry.target);
				else seen.delete(entry.target);
			}
			covered = seen.size > 0;
		});
		document
			.querySelectorAll("main .btn-primary, .section--convite .btn, .footer, .busca, .widget-wrapper")
			.forEach((element) => watcher?.observe(element));
	});
</script>

{#if !reading}
	<a
		class="btn btn-primary barra"
		class:hidden
		href={buildWhatsAppUrl(message)}
		target="_blank"
		rel="noopener"
		aria-label="Conversar pelo WhatsApp"
		data-contato-local="botao_flutuante">WhatsApp</a
	>
{/if}

<style>
	/* No computador, o botão do topo acompanha a página e faz este papel */
	.barra {
		display: none;
	}

	@media (max-width: 1239px) {
		.barra {
			position: fixed;
			right: 14px;
			bottom: calc(14px + env(safe-area-inset-bottom, 0px) + var(--cookie-notice-space, 0px));
			z-index: 15;
			display: flex;
			min-height: 46px;
			padding: 0 18px;
			font-size: 1rem;
			box-shadow: 0 8px 28px -8px #10353d80;
			transition:
				opacity 0.25s,
				translate 0.25s,
				visibility 0.25s;
		}

		.hidden {
			opacity: 0;
			visibility: hidden;
			translate: 0 16px;
		}
	}
</style>
