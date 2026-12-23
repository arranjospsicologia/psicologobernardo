<script lang="ts">
	import type { Snippet } from "svelte";
	import { highlight, loadIndex, search, type SearchResult } from "$lib/utils/busca";

	interface Props {
		/** Quantos resultados mostrar */
		max?: number;
		/** Mostra a descrição de cada artigo encontrado */
		descricoes?: boolean;
		/** O que aparece enquanto ninguém busca */
		children: Snippet;
	}

	let { max = 8, descricoes = false, children }: Props = $props();

	let query = $state("");
	let result = $state<SearchResult | null>(null);
	let failed = $state(false);
	let input: HTMLInputElement;

	async function update() {
		const asked = query.trim();
		failed = false;
		if (!asked) {
			result = null;
			return;
		}
		try {
			const found = await search(asked);
			if (query.trim() === asked) result = found;
		} catch {
			failed = true;
		}
	}

	function clear() {
		query = "";
		result = null;
		failed = false;
		input.focus();
	}

	const status = $derived.by(() => {
		if (failed) return "A busca não carregou. Tente de novo em instantes.";
		if (!result) return "";
		const total = result.entries.length;
		if (!total) return "Nenhum artigo com essa palavra. Tente outra, como ansiedade ou casal.";
		if (result.partial) return "Estes chegam mais perto do que você escreveu:";
		const count = total === 1 ? "1 artigo encontrado" : `${total} artigos encontrados`;
		return total > max ? `${count}, estes são os mais próximos:` : `${count}:`;
	});
</script>

<div class="busca" role="search">
	<label for="busca-artigos">Buscar em todos os artigos</label>
	<div class="campo">
		<svg
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			aria-hidden="true"><circle cx="8.5" cy="8.5" r="6.5" /><path d="m13.5 13.5 5 5" /></svg
		>
		<input
			id="busca-artigos"
			type="text"
			enterkeyhint="search"
			autocomplete="off"
			placeholder="ansiedade, ciúme, sono"
			bind:this={input}
			bind:value={query}
			oninput={update}
			onfocus={() => loadIndex().catch(() => {})}
		/>
		{#if query}<button type="button" onclick={clear}>Limpar</button>{/if}
	</div>
	<p class="estado" role="status">{status}</p>
</div>

{#if result}
	<div class="artigos-lista">
		{#each result.entries.slice(0, max) as entry (entry.href)}
			<article class="linha-artigo">
				<a href={entry.href}>
					<div>
						<h3>
							{#each highlight(entry.title, result.terms) as part}{#if part.found}<mark
										>{part.text}</mark
									>{:else}{part.text}{/if}{/each}
						</h3>
						{#if descricoes}
							<p>
								{#each highlight(entry.description, result.terms) as part}{#if part.found}<mark
											>{part.text}</mark
										>{:else}{part.text}{/if}{/each}
							</p>
						{/if}
					</div>
				</a>
			</article>
		{/each}
	</div>
{:else}
	{@render children()}
{/if}

<style>
	label {
		display: block;
		margin-bottom: 0.5rem;
		font-weight: 600;
	}

	.campo {
		display: flex;
		align-items: center;
		gap: 12px;
		padding-inline: 16px;
		background: #fff;
		border-radius: 12px;
		box-shadow: inset 0 0 0 1.5px #10353d73;
	}

	.campo:focus-within {
		box-shadow: inset 0 0 0 2.5px var(--petroleo);
	}

	.campo svg {
		flex: none;
		width: 19px;
	}

	input {
		flex: 1;
		min-width: 0;
		height: 56px;
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		color: inherit;
	}

	input:focus-visible {
		outline: 0;
	}

	input::placeholder {
		color: #5b737a;
		opacity: 1;
	}

	.campo button {
		min-height: 44px;
		font-size: 0.97rem;
		font-weight: 600;
	}

	.estado {
		min-height: 1.6em;
		margin-block: 0.7rem 1rem;
		font-size: 0.97rem;
		color: var(--tinta-2);
	}

	mark {
		background: none;
		color: inherit;
		font-weight: 600;
		text-decoration: underline;
		text-decoration-color: var(--turquesa);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.22em;
	}
</style>
