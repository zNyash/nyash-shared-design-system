<script lang="ts">
	import { above, LEVEL_BG } from '../level';
	import { TONE_BG, type Tone } from '../tone';
	import { cn } from '../utils';

	export interface BarItem {
		label: string;
		value: number;
		tone: Tone;
	}

	type Props = { items: BarItem[]; format: (v: number) => string; class?: string };

	let { items, format, class: className }: Props = $props();

	const track = LEVEL_BG[above()];
	const sorted = $derived([...items].sort((a, b) => b.value - a.value));
	const max = $derived(Math.max(0, ...sorted.map((i) => i.value)));
</script>

<div class={cn('flex flex-col gap-1.5', className)}>
	{#each sorted as item (item.label)}
		<div data-bar-row={item.label} class="grid grid-cols-[minmax(0,110px)_1fr_auto] items-center gap-2">
			<span class="flex min-w-0 items-center gap-1.5 text-body">
				<span aria-hidden="true" class={cn('size-2 shrink-0 rounded-small', TONE_BG[item.tone])}></span>
				<span class="truncate">{item.label}</span>
			</span>
			<span class={cn('h-1.5 overflow-hidden rounded-small', track)}>
				<span
					data-bar-fill
					class={cn('block h-full', TONE_BG[item.tone])}
					style:width="{max > 0 ? (Math.max(0, item.value) / max) * 100 : 0}%"
				></span>
			</span>
			<span class="text-right text-body-strong whitespace-nowrap">{format(item.value)}</span>
		</div>
	{/each}
</div>
