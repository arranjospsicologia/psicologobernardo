<script lang="ts">
	import At from "./At.svelte";
	import Seta from "./Seta.svelte";

	let { items }: { items: Array<{ question: string; answer: string }> } = $props();
</script>

<!-- O mesmo "name" faz o navegador manter só uma pergunta aberta -->
<div class="faq-container">
	{#each items as item, i}
		<details class="faq-item" name="duvidas" open={i === 0}>
			<summary class="faq-question"><At texto={item.question} /><Seta /></summary>
			<div class="faq-answer">
				<p>{item.answer}</p>
			</div>
		</details>
	{/each}
</div>
