<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import { above, LEVEL_HOVER_BG } from '../level';
	import { TONE_TINT, type Tone } from '../tone';
	import { cn } from '../utils';

	type Props = {
		title: string;
		/** Secondary bit shown muted after the title, on the same line (e.g. the place). */
		titleNote?: string;
		caption?: string;
		amount?: string;
		/** A string shows its first letter; a component is a Lucide icon. */
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		icon?: string | Component<any>;
		tone?: Tone;
		href?: string;
		onclick?: () => void;
		/** Opt-in ring for special cases. Off by default. */
		ring?: boolean;
		trailing?: Snippet;
		class?: string;
		[key: `data-${string}`]: unknown;
	};

	let {
		title,
		titleNote,
		caption,
		amount,
		icon,
		tone = 'accent',
		href,
		onclick,
		ring = false,
		trailing,
		class: className,
		...rest
	}: Props = $props();

	const hover = LEVEL_HOVER_BG[above()];
	const interactive = $derived(Boolean(href || onclick));
	const classes = $derived(
		cn(
			'-mx-(--row-px) grid w-[calc(100%+2*var(--row-px))] grid-cols-[var(--control-height)_minmax(0,1fr)_auto] items-center gap-2 rounded-control px-(--row-px) py-(--row-py) text-left',
			!icon && 'grid-cols-[minmax(0,1fr)_auto]',
			interactive && cn('cursor-pointer outline-none focus-ring', hover),
			ring && 'ring-1 ring-layer-5',
			className
		)
	);
</script>

{#snippet body()}
	{#if icon}
		<span
			aria-hidden="true"
			class={cn(
				'flex size-(--control-height) items-center justify-center rounded-small text-[12px] font-bold',
				TONE_TINT[tone]
			)}
		>
			{#if typeof icon === 'string'}
				{icon.charAt(0).toUpperCase()}
			{:else}
				{@const Icon = icon}
				<Icon size={16} />
			{/if}
		</span>
	{/if}
	<span class="flex min-w-0 flex-col">
		<span class="flex min-w-0 items-baseline gap-1">
			<span class="min-w-0 truncate text-title text-text">{title}</span>
			{#if titleNote}<span class="max-w-1/2 shrink-0 truncate text-title text-muted">· {titleNote}</span>{/if}
		</span>
		{#if caption}<span class="truncate text-subtitle text-muted">{caption}</span>{/if}
	</span>
	<span class="flex items-center gap-2">
		{#if amount}<span class="text-body-strong whitespace-nowrap">{amount}</span>{/if}
		{@render trailing?.()}
	</span>
{/snippet}

{#if href}
	<a {href} class={classes} {...rest}>{@render body()}</a>
{:else if onclick}
	<button type="button" {onclick} class={classes} {...rest}>{@render body()}</button>
{:else}
	<div class={classes} {...rest}>{@render body()}</div>
{/if}
