<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../utils';

	type Props = { label?: string; class?: string; children: Snippet };

	let { label, class: className, children }: Props = $props();
</script>

<div role="group" aria-label={label} class={cn('flex flex-col', className)}>
	{#if label}<p class="mb-1 text-overline text-muted uppercase">{label}</p>{/if}
	{@render children()}
</div>
