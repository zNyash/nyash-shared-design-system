<script lang="ts" module>
	import type { Component } from 'svelte';

	export interface NavItem {
		href: string;
		label: string;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		icon: Component<any>;
		/** Secondary items sit under a divider on desktop and are left out of the phone tab bar. */
		group?: 'primary' | 'secondary';
	}
</script>

<script lang="ts">
	import Plus from '@lucide/svelte/icons/plus';
	import type { Snippet } from 'svelte';
	import { cn } from '../utils';
	import Button from './Button.svelte';
	import Level from './internal/Level.svelte';

	type Props = {
		brand: string;
		nav: NavItem[];
		/** href of the current page. */
		current: string;
		newLabel?: string;
		onNew: () => void;
		/** Pinned to the bottom of the desktop sidebar (e.g. "closes in 8 days"). */
		sidebarFooter?: Snippet;
		children: Snippet;
	};

	let { brand, nav, current, newLabel = 'New', onNew, sidebarFooter, children }: Props = $props();

	const primary = $derived(nav.filter((i) => (i.group ?? 'primary') === 'primary'));
	const secondary = $derived(nav.filter((i) => i.group === 'secondary'));
</script>

{#snippet sideItem(item: NavItem)}
	{@const active = item.href === current}
	<a
		href={item.href}
		aria-current={active ? 'page' : undefined}
		class={cn(
			'flex h-(--control-height) min-w-0 items-center gap-2 rounded-control px-(--row-px) text-tab outline-none focus-ring',
			active
				? 'bg-layer-1 text-text shadow-[inset_2px_0_0_var(--color-accent)]'
				: 'text-muted hover:bg-surface hover:text-text'
		)}
	>
		<item.icon size={16} aria-hidden="true" class={cn('shrink-0', active && 'text-accent')} />
		<span class="min-w-0 truncate">{item.label}</span>
	</a>
{/snippet}

<div class="flex min-h-dvh bg-surface">
	<nav
		aria-label="Sidebar"
		class="sticky top-0 hidden h-dvh w-[200px] shrink-0 flex-col gap-1 bg-crust p-2.5 md:flex"
	>
		<Level level={0}>
			<div class="flex items-center gap-1.5 px-1.5 pt-1 pb-2.5 font-bold">
				<span aria-hidden="true" class="size-2.5 bg-accent"></span>
				<span class="truncate">{brand}</span>
			</div>
			<Button variant="primary" icon={Plus} class="mb-1.5 w-full" onclick={onNew}>{newLabel}</Button>
			{#each primary as item (item.href)}{@render sideItem(item)}{/each}
			{#if secondary.length}
				<div aria-hidden="true" class="my-2 h-px bg-layer-4"></div>
				{#each secondary as item (item.href)}{@render sideItem(item)}{/each}
			{/if}
			{#if sidebarFooter}<div class="mt-auto">{@render sidebarFooter()}</div>{/if}
		</Level>
	</nav>

	<main class="min-w-0 flex-1 px-4 pb-[120px] md:p-6">
		{@render children()}
	</main>

	<nav
		aria-label="Tabs"
		class="fixed inset-x-0 bottom-0 z-30 flex h-[52px] bg-crust shadow-bar-up md:hidden"
	>
		{#each primary as item (item.href)}
			{@const active = item.href === current}
			<a
				href={item.href}
				aria-current={active ? 'page' : undefined}
				class={cn(
					'relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] leading-[14px] font-medium outline-none focus-ring',
					active
						? 'text-accent before:absolute before:inset-x-1/4 before:top-0 before:h-0.5 before:bg-accent'
						: 'text-muted'
				)}
			>
				<item.icon size={18} aria-hidden="true" />
				<span class="max-w-full truncate px-1">{item.label}</span>
			</a>
		{/each}
	</nav>

	<div class="fixed right-3 bottom-[64px] z-30 md:hidden">
		<Button
			data-testid="fab"
			variant="primary"
			icon={Plus}
			class="rounded-container shadow-float"
			onclick={onNew}>{newLabel}</Button
		>
	</div>
</div>
