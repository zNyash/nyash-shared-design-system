<script lang="ts">
	import { untrack } from 'svelte';
	import CurrencyInput from '../CurrencyInput.svelte';

	let { start = 0 }: { start?: number } = $props();
	let cents = $state(untrack(() => start));
</script>

<CurrencyInput label="Total price" locale="pt-BR" currency="BRL" bind:value={cents} />
<output data-testid="cents">{cents}</output>
