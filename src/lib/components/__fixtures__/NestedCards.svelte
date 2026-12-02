<script lang="ts">
	import Card from '../Card.svelte';
	import Self from './NestedCards.svelte';

	let { depth }: { depth: number } = $props();
</script>

<Card data-testid={depth === 1 ? 'innermost' : `card-${depth}`}>
	{#if depth > 1}<Self depth={depth - 1} />{/if}
</Card>
