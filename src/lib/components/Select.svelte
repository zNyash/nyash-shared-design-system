<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import { Select } from 'bits-ui';
	import { above, LEVEL_BG } from '../level';
	import { cn } from '../utils';

	export interface SelectItem {
		value: string;
		label: string;
	}

	type Props = {
		value?: string;
		items: SelectItem[];
		placeholder?: string;
		/** Accessible name. */
		label: string;
		id?: string;
		class?: string;
	};

	let { value = $bindable(), items, placeholder = 'Select…', label, id, class: className }: Props = $props();

	const own = above();
	const selected = $derived(items.find((i) => i.value === value));
</script>

<Select.Root type="single" bind:value={value as string} {items}>
	<Select.Trigger
		{id}
		aria-label={label}
		class={cn(
			'flex h-(--control-height) w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-control px-(--control-px) text-input outline-none hover:ring-1 hover:ring-accent focus-visible:ring-1 focus-visible:ring-accent data-[state=open]:ring-1 data-[state=open]:ring-accent',
			LEVEL_BG[own],
			selected ? 'text-text' : 'text-muted',
			className
		)}
	>
		<span class="truncate">{selected?.label ?? placeholder}</span>
		<ChevronDown size={16} aria-hidden="true" class="shrink-0 text-muted" />
	</Select.Trigger>
	<Select.Portal>
		<Select.Content
			sideOffset={4}
			class="z-50 max-h-72 min-w-(--bits-select-anchor-width) rounded-container bg-layer-2 p-1 shadow-float outline-none data-[side=bottom]:data-[state=open]:animate-dropdown-in data-[side=bottom]:data-[state=closed]:animate-dropdown-out data-[side=top]:data-[state=open]:animate-dropup-in data-[side=top]:data-[state=closed]:animate-dropup-out"
		>
			<Select.Viewport>
				{#each items as item (item.value)}
					<Select.Item
						value={item.value}
						label={item.label}
						class="flex h-(--control-height) cursor-pointer items-center justify-between gap-2 rounded-control px-(--row-px) text-option text-text outline-none select-none data-highlighted:bg-layer-3"
					>
						{#snippet children({ selected })}
							{item.label}
							{#if selected}<Check size={16} aria-hidden="true" class="text-accent" />{/if}
						{/snippet}
					</Select.Item>
				{/each}
			</Select.Viewport>
		</Select.Content>
	</Select.Portal>
</Select.Root>
