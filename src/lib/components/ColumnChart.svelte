<script lang="ts">
	import { above, LEVEL_BG } from '../level';
	import { cn } from '../utils';

	export interface ColumnItem {
		label: string;
		value: number;
	}

	type Props = {
		items: ColumnItem[];
		/** Index drawn in the accent (e.g. the current statement). */
		highlight?: number;
		height?: number;
		format?: (v: number) => string;
		class?: string;
	};

	let { items, highlight = 0, height = 96, format, class: className }: Props = $props();

	const bar = LEVEL_BG[above(2)];
	const max = $derived(Math.max(0, ...items.map((i) => i.value)));
</script>

<div class={cn('flex flex-col gap-1', className)}>
	<div class="flex items-end gap-1.5" style:height="{height}px">
		{#each items as item, i (item.label)}
			<div
				role="img"
				aria-label="{item.label}: {format ? format(item.value) : item.value}"
				class={cn('flex-1 rounded-small', i === highlight ? 'bg-accent' : bar)}
				style:height="{max > 0 ? (Math.max(0, item.value) / max) * 100 : 0}%"
			></div>
		{/each}
	</div>
	<div class="flex gap-1.5">
		{#each items as item (item.label)}
			<span class="flex-1 truncate text-center text-caption text-muted">{item.label}</span>
		{/each}
	</div>
</div>
