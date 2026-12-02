<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../utils';

	type Props = { title: string; actions?: Snippet; class?: string };

	let { title, actions, class: className }: Props = $props();
</script>

<header
	class={cn(
		'sticky top-0 z-10 -mx-4 flex items-center justify-between gap-2 bg-surface px-4 py-2.5 shadow-bar',
		'md:static md:mx-0 md:px-0 md:py-0 md:shadow-none',
		className
	)}
>
	<h1 class="min-w-0 truncate text-page-title">{title}</h1>
	{#if actions}<div class="flex shrink-0 items-center gap-2">{@render actions()}</div>{/if}
</header>
