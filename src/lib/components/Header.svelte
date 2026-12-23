<script lang="ts">
	import { onMount } from "svelte";
	import { afterNavigate } from "$app/navigation";
	import { page } from "$app/state";
	import At from "./At.svelte";
	import Seta from "./Seta.svelte";
	import { serviceNavItems, themeItems, type NavigationItem } from "$lib/data/siteNavigation";
	import { buildWhatsAppUrl, whatsappMessages } from "$lib/data/siteProfile";

	interface Item {
		name: string;
		href: string;
		/** Texto do link para a página geral, dentro do menu do celular */
		all?: string;
		sub?: NavigationItem[];
	}

	const items: Item[] = [
		{ name: "Início", href: "/" },
		{ name: "Sobre", href: "/sobre/" },
		{
			name: "Serviços",
			href: "/servicos/",
			all: "Visão geral dos serviços",
			sub: serviceNavItems,
		},
		{
			name: "Como posso ajudar",
			href: "/experiencia/",
			all: "Ver todas as demandas",
			sub: themeItems,
		},
		{ name: "Localização", href: "/psicologo-vitoria-es/psicologo-jardim-da-penha/" },
		{ name: "Artigos", href: "/artigos/" },
		{ name: "Contato", href: "/contato/" },
	];

	const whatsapp = buildWhatsAppUrl(whatsappMessages.default);
	const path = $derived(page.url.pathname.replace(/\/*$/, "/"));
	const current = (href: string) => (path === href ? "page" : undefined);

	let open = $state<string | null>(null);
	let scrolled = $state(false);
	/** O botão do topo só ganha cor quando o convite da página sai da tela */
	let accent = $state(false);

	let header: HTMLElement;
	let menu: HTMLDialogElement;
	let closing: ReturnType<typeof setTimeout>;
	let pointer = "";
	let watcher: IntersectionObserver | undefined;

	function show(name: string | null) {
		clearTimeout(closing);
		open = name;
	}

	function leave(event: PointerEvent) {
		if (event.pointerType === "mouse") closing = setTimeout(() => (open = null), 180);
	}

	function toggle(name: string) {
		// Com mouse o menu já abriu ao passar por cima: o clique não deve fechá-lo.
		show(pointer === "mouse" || open !== name ? name : null);
		pointer = "";
	}

	function escape(event: KeyboardEvent) {
		if (event.key !== "Escape" || !open) return;
		const li = event.currentTarget as HTMLElement;
		show(null);
		li.querySelector("button")?.focus();
	}

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 8);
		const onPointerDown = (event: PointerEvent) => {
			if (!header.contains(event.target as Node)) show(null);
		};
		const wide = matchMedia("(min-width: 1240px)");
		const onWide = () => wide.matches && menu.close();
		onScroll();
		addEventListener("scroll", onScroll, { passive: true });
		document.addEventListener("pointerdown", onPointerDown);
		wide.addEventListener("change", onWide);
		return () => {
			removeEventListener("scroll", onScroll);
			document.removeEventListener("pointerdown", onPointerDown);
			wide.removeEventListener("change", onWide);
			watcher?.disconnect();
		};
	});

	afterNavigate(() => {
		show(null);
		menu.close();
		watcher?.disconnect();
		accent = false;
		const button = document.querySelector("main .btn-primary");
		if (!button) return;
		watcher = new IntersectionObserver(
			([entry]) => (accent = !entry.isIntersecting && entry.boundingClientRect.top < 80),
			{ rootMargin: "-76px 0px 0px" },
		);
		watcher.observe(button);
	});
</script>

{#snippet marca()}
	<img src="/images/site/marca.svg" width="44" height="38" alt="" />Bernardo Carielo
{/snippet}

<header class="header" class:scrolled class:accent bind:this={header}>
	<div class="container">
		<a class="marca" href="/">{@render marca()}</a>

		<nav aria-label="Principal">
			<ul>
				{#each items as item, i}
					{#if item.sub}
						<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
						<li
							class="tem-sub"
							class:aberto={open === item.name}
							onpointerenter={(e) => e.pointerType === "mouse" && show(item.name)}
							onpointerleave={leave}
							onfocusout={(e) => {
								if (!e.currentTarget.contains(e.relatedTarget as Node)) show(null);
							}}
							onkeydown={escape}
						>
							<a href={item.href} aria-current={current(item.href)}><At texto={item.name} /></a>
							<button
								type="button"
								aria-expanded={open === item.name}
								aria-controls="menu-{i}"
								aria-label="Abrir {item.name}"
								onpointerdown={(e) => (pointer = e.pointerType)}
								onclick={() => toggle(item.name)}
							>
								<Seta />
							</button>
							<ul class="painel" id="menu-{i}">
								{#each item.sub as sub}
									<li>
										<a href={sub.href} aria-current={current(sub.href)} onclick={() => show(null)}
											><At texto={sub.name} /></a
										>
									</li>
								{/each}
							</ul>
						</li>
					{:else}
						<li>
							<a href={item.href} aria-current={current(item.href)}><At texto={item.name} /></a>
						</li>
					{/if}
				{/each}
			</ul>
		</nav>

		<a class="btn contato" href={whatsapp}>Enviar mensagem</a>
		<button class="abrir" type="button" aria-haspopup="dialog" onclick={() => menu.showModal()}>
			<i></i>Menu
		</button>
	</div>
</header>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	class="menu"
	aria-label="Menu"
	bind:this={menu}
	onclick={(e) => (e.target as Element).closest("a") && menu.close()}
>
	<div class="menu__topo">
		<a class="marca" href="/">{@render marca()}</a>
		<button type="button" onclick={() => menu.close()}>Fechar</button>
	</div>
	<ul class="menu__lista">
		{#each items as item}
			<li>
				{#if item.sub}
					<details name="menu">
						<summary><At texto={item.name} /><Seta /></summary>
						<ul>
							<li><a href={item.href}>{item.all}</a></li>
							{#each item.sub as sub}
								<li><a href={sub.href} aria-current={current(sub.href)}>{sub.name}</a></li>
							{/each}
						</ul>
					</details>
				{:else}
					<a href={item.href} aria-current={current(item.href)}><At texto={item.name} /></a>
				{/if}
			</li>
		{/each}
	</ul>
	<a class="btn btn-primary" href={whatsapp} data-contato-local="cabecalho">Falar pelo WhatsApp</a>
</dialog>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 20;
		background: var(--creme);
		transition: box-shadow 0.3s;
	}

	.scrolled {
		box-shadow: 0 1px 0 var(--fio);
	}

	.header .container {
		display: flex;
		align-items: center;
		gap: 28px;
		height: 76px;
	}

	.marca {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-right: auto;
		font-weight: 600;
		letter-spacing: -0.015em;
		text-decoration: none;
		white-space: nowrap;
	}

	nav > ul {
		display: flex;
		gap: clamp(16px, 1.9vw, 30px);
	}

	nav li {
		position: relative;
		display: flex;
		align-items: center;
	}

	nav a {
		display: block;
		font-size: 0.97rem;
		text-decoration: none;
		white-space: nowrap;
	}

	nav > ul > li > a {
		padding-block: 14px;
	}

	.tem-sub > button {
		display: grid;
		place-items: center;
		width: 28px;
		height: 44px;
	}

	.tem-sub > button :global(svg) {
		width: 11px;
		transition: rotate 0.25s;
	}

	.aberto > button :global(svg) {
		rotate: 180deg;
	}

	.aberto > a :global(.at) {
		font-weight: 600;
	}

	.painel {
		position: absolute;
		top: 100%;
		left: -24px;
		width: max-content;
		padding: 14px 10px;
		background: var(--claro);
		border-radius: 16px;
		box-shadow:
			0 18px 50px -18px #10353d40,
			0 0 0 1px #10353d12;
		opacity: 0;
		visibility: hidden;
		translate: 0 -6px;
		transition:
			opacity 0.18s,
			translate 0.25s var(--curva),
			visibility 0.18s;
	}

	.aberto .painel {
		opacity: 1;
		visibility: visible;
		translate: 0 0;
	}

	.painel li {
		display: block;
	}

	.painel a {
		padding: 10px 16px;
		font-size: 1.02rem;
		border-radius: 10px;
	}

	.contato {
		min-height: 44px;
		padding: 0 1.15rem;
		font-size: 0.97rem;
		white-space: nowrap;
		box-shadow: inset 0 0 0 1.5px #10353d55;
	}

	.contato:hover {
		background: #10353d10;
	}

	.accent .contato {
		background: var(--petroleo);
		color: #fff;
		box-shadow: none;
	}

	.abrir {
		display: none;
		align-items: center;
		gap: 10px;
		min-height: 48px;
		padding-inline: 4px;
		font-weight: 600;
	}

	.abrir i {
		width: 20px;
		height: 9px;
		border-block: 2px solid;
	}

	.menu {
		width: 100%;
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0;
		padding: 0;
		border: 0;
		background: var(--creme);
		color: var(--tinta);
		overflow-y: auto;
	}

	.menu[open] {
		animation: abrir 0.25s var(--curva);
	}

	@keyframes abrir {
		from {
			opacity: 0;
			translate: 0 -8px;
		}
	}

	.menu__topo {
		display: flex;
		align-items: center;
		height: 64px;
		padding-inline: var(--margem);
	}

	.menu__topo button {
		min-height: 48px;
		font-weight: 600;
	}

	.menu__lista {
		padding: 12px var(--margem) 24px;
	}

	.menu__lista > li {
		border-bottom: 1px solid var(--fio);
	}

	.menu__lista > li > a,
	.menu summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 62px;
		font-size: 1.55rem;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	.menu__lista :global(.at) {
		font-weight: 300;
	}

	.menu__lista > li > a[aria-current] :global(.at),
	.menu__lista [open] > summary :global(.at) {
		font-weight: 600;
	}

	.menu summary :global(svg) {
		width: 15px;
		transition: rotate 0.25s;
	}

	.menu [open] > summary :global(svg) {
		rotate: 180deg;
	}

	.menu details ul {
		padding-bottom: 16px;
	}

	.menu details a {
		display: flex;
		align-items: center;
		min-height: 46px;
		font-size: 1.08rem;
		color: var(--tinta-2);
		text-decoration: none;
	}

	.menu details a[aria-current] {
		color: var(--tinta);
		font-weight: 600;
	}

	.menu > .btn {
		width: calc(100% - 2 * var(--margem));
		margin: 8px var(--margem) 32px;
	}

	@media (max-width: 1239px) {
		nav,
		.contato {
			display: none;
		}

		.abrir {
			display: flex;
		}
	}

	@media (max-width: 760px) {
		.header .container {
			height: 64px;
		}
	}
</style>
