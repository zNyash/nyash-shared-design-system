<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Component, Snippet } from 'svelte';
	import { cn } from '../utils';

	export interface MenuItem {
		label: string;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		icon?: Component<any>;
		tone?: 'danger';
		onSelect: () => void;
	}

	type Props = {
		trigger: Snippet<[Record<string, unknown>]>;
		items: MenuItem[];
		align?: 'start' | 'center' | 'end';
	};

	let { trigger, items, align = 'end' }: Props = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}{@render trigger(props)}{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Portal>
		<DropdownMenu.Content
			sideOffset={4}
			{align}
			class="z-50 min-w-40 rounded-container bg-layer-2 p-1 shadow-float outline-none data-[side=bottom]:data-[state=open]:animate-dropdown-in data-[side=bottom]:data-[state=closed]:animate-dropdown-out data-[side=top]:data-[state=open]:animate-dropup-in data-[side=top]:data-[state=closed]:animate-dropup-out"
		>
			{#each items as item (item.label)}
				<DropdownMenu.Item
					onSelect={item.onSelect}
					class={cn(
						'flex h-(--control-height) cursor-pointer items-center gap-2 rounded-control px-(--row-px) text-option outline-none select-none data-highlighted:bg-layer-3',
						item.tone === 'danger' ? 'text-danger' : 'text-text'
					)}
				>
					{#if item.icon}<item.icon size={16} aria-hidden="true" />{/if}
					{item.label}
				</DropdownMenu.Item>
			{/each}
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
