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
		z-index: 30;
		display: flex;
		align-items: center;
		gap: 1rem;
		width: max-content;
		max-width: calc(100% - 24px);
		padding: 0.6rem 0.6rem 0.6rem 1.2rem;
		background: var(--claro);
		border-radius: 14px;
		box-shadow:
			0 18px 50px -18px #10353d59,
			0 0 0 1px #10353d1f;
		font-size: 0.95rem;
		line-height: 1.4;
	}

	.cookie-emoji {
		margin-right: 0.25rem;
	}

	a {
		text-underline-offset: 0.25em;
		white-space: nowrap;
	}

	button {
		flex-shrink: 0;
		min-height: 44px;
		padding: 0 1.3rem;
		border-radius: 10px;
		background: var(--tinta);
		color: #fff;
		font-weight: 600;
	}
</style>
