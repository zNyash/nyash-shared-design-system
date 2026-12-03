<script lang="ts">
	import BarList from '../BarList.svelte';
	import ChartToggle from '../ChartToggle.svelte';
	import Donut from '../Donut.svelte';

	let { zeros = false }: { zeros?: boolean } = $props();

	const items = $derived([
		{ label: 'Shopping', value: zeros ? 0 : 389.9, tone: 'cat-6' as const },
		{ label: 'Food', value: zeros ? 0 : 612.4, tone: 'cat-1' as const },
		{ label: 'Transport', value: zeros ? 0 : 214.3, tone: 'cat-3' as const }
	]);
	const format = (v: number) => `R$ ${v.toFixed(2)}`;
</script>

<ChartToggle>
	{#snippet children(mode)}
		{#if mode === 'bars'}
			<BarList {items} {format} />
		{:else}
			<Donut {items} />
		{/if}
	{/snippet}
</ChartToggle>
