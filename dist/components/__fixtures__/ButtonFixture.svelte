<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import Button from '../Button.svelte';
	import Card from '../Card.svelte';

	let {
		inCard = false,
		...props
	}: { inCard?: boolean } & Record<string, unknown> = $props();
</script>

{#if inCard}
	<Card><Button data-testid="btn" {...props}>Save</Button></Card>
{:else if props.iconOnly}
	<Button data-testid="btn" icon={X} {...props} />
{:else}
	<Button data-testid="btn" {...props}>Save</Button>
{/if}
