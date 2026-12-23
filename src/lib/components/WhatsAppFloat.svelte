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

	// Só aparece quando nenhum outro convite está na tela.
	let hidden = $state(true);
	let watcher: IntersectionObserver | undefined;

	onMount(() => () => watcher?.disconnect());

	afterNavigate(() => {
		watcher?.disconnect();
		hidden = true;
		const seen = new Set<Element>();
		watcher = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) seen.add(entry.target);
				else seen.delete(entry.target);
			}
			hidden = seen.size > 0;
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
		data-contato-local="botao_flutuante">Conversar pelo WhatsApp</a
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
			right: 12px;
			bottom: calc(12px + var(--cookie-notice-space, 0px));
			z-index: 15;
			display: flex;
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

	@media (max-width: 760px) {
		.barra {
			left: 12px;
		}
	}
</style>
