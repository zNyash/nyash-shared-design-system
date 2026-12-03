<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import { cn } from '../utils';

	type Props = {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		icon?: Component<any>;
		title: string;
		caption?: string;
		action?: Snippet;
		class?: string;
	};

	let { icon: Icon, title, caption, action, class: className }: Props = $props();
</script>

<div class={cn('flex flex-col items-center gap-2 py-8 text-center', className)}>
	{#if Icon}<Icon size={24} aria-hidden="true" class="text-muted" />{/if}
	<p class="text-card-title">{title}</p>
	{#if caption}<p class="max-w-xs text-caption text-muted">{caption}</p>{/if}
	{#if action}<div class="mt-2">{@render action()}</div>{/if}
</div>
