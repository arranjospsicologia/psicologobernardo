<script lang="ts">
	import type { Snippet } from "svelte";

	interface Props {
		/** white: leitura; beige: creme; gradient: convite final, em petróleo */
		variant?: "white" | "beige" | "gradient";
		class?: string;
		id?: string;
		children: Snippet;
	}

	let { variant = "white", class: className = "", id, children }: Props = $props();

	const variants = {
		white: "section--claro",
		beige: "section--creme",
		gradient: "section--convite",
	};
</script>

<section {id} class="section {variants[variant]} {className}">
	<div class="container">
		{@render children()}
	</div>
</section>
