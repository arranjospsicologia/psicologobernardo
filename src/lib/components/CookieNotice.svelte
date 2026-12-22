<script lang="ts">
	import { onMount } from "svelte";

	// Aviso simples de cookies (só informativo, com botão "Ok").
	// A ciência fica salva no navegador por COOKIE_NOTICE_DAYS dias;
	// depois disso o aviso volta a aparecer uma vez.
	const STORAGE_KEY = "cookie-notice-ok";
	const COOKIE_NOTICE_DAYS = 365;

	let visible = $state(false);
	let height = $state(0);

	// Avisa o botão flutuante do WhatsApp quanto espaço este aviso ocupa.
	$effect(() => {
		const root = document.documentElement;
		root.style.setProperty(
			"--cookie-notice-space",
			visible && height ? `${height + 12}px` : "0px",
		);
		return () => root.style.removeProperty("--cookie-notice-space");
	});

	onMount(() => {
		try {
			const saved = Number(localStorage.getItem(STORAGE_KEY));
			if (!saved || Date.now() > saved) visible = true;
		} catch {
			visible = true;
		}
	});

	function dismiss() {
		try {
			const expires = Date.now() + COOKIE_NOTICE_DAYS * 24 * 60 * 60 * 1000;
			localStorage.setItem(STORAGE_KEY, String(expires));
		} catch {
			/* navegador sem localStorage: apenas fecha */
		}
		visible = false;
	}
</script>

{#if visible}
	<div class="cookie-notice" bind:offsetHeight={height} role="region" aria-label="Aviso de cookies">
		<p>
			<span class="cookie-emoji" aria-hidden="true">🍪</span>
			Este site utiliza cookies para análise de tráfego.
			<a href="/politica-privacidade/#cookies">Saiba mais</a>
		</p>
		<button type="button" onclick={dismiss}>Ok</button>
	</div>
{/if}

<style>
	.cookie-notice {
		position: fixed;
		left: 50%;
		bottom: 1rem;
		transform: translateX(-50%);
		z-index: 1000;
		display: flex;
		align-items: center;
		gap: 1rem;
		width: max-content;
		max-width: calc(100% - 2rem);
		padding: 0.75rem 0.75rem 0.75rem 1.25rem;
		background: var(--white, #fff);
		color: var(--text-color, #333);
		border: 1px solid var(--border-light, #e5e5e5);
		border-radius: 999px;
		box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
		font-size: 0.95rem;
		line-height: 1.4;
		animation: cookie-in 0.35s ease-out;
	}

	p {
		margin: 0;
	}

	.cookie-emoji {
		font-size: 1.2rem;
		margin-right: 0.25rem;
	}

	a {
		color: var(--primary-dark, #047c82);
		text-decoration: underline;
		white-space: nowrap;
	}

	button {
		flex-shrink: 0;
		padding: 0.5rem 1.4rem;
		border: none;
		border-radius: 999px;
		background: var(--primary-dark, #047c82);
		color: var(--white, #fff);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.2s;
	}

	button:hover,
	button:focus-visible {
		background: var(--primary-color, #08ba9c);
	}

	button:focus-visible {
		outline: 2px solid var(--primary-dark, #047c82);
		outline-offset: 2px;
	}

	@media (max-width: 560px) {
		.cookie-notice {
			border-radius: 1rem;
			padding: 0.85rem 1rem;
			font-size: 0.9rem;
		}
	}

	@keyframes cookie-in {
		from {
			opacity: 0;
			transform: translate(-50%, 0.75rem);
		}
		to {
			opacity: 1;
			transform: translate(-50%, 0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cookie-notice {
			animation: none;
		}
	}
</style>
