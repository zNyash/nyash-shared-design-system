<script lang="ts">
	import type { Snippet } from 'svelte';
	import { donutSegments } from '../charts/donut';
	import { above } from '../level';
	import type { Tone } from '../tone';
	import { cn } from '../utils';

	export interface DonutItem {
		label: string;
		value: number;
		tone: Tone;
	}

	type Props = {
		items: DonutItem[];
		size?: number;
		thickness?: number;
		/** Content in the middle (e.g. the total). */
		center?: Snippet;
		class?: string;
	};

	let { items, size = 140, thickness = 18, center, class: className }: Props = $props();

	const LAYER_VAR = ['--crust', '--surface', '--layer-1', '--layer-2', '--layer-3', '--layer-4', '--layer-5'];
	const trackColor = `var(${LAYER_VAR[above()]})`;

	const r = $derived((size - thickness) / 2);
	const circ = $derived(2 * Math.PI * r);
	const segments = $derived(donutSegments(items.map((i) => i.value)));
	const GAP = 1; // px between segments
</script>

<div class={cn('relative inline-grid place-items-center', className)} style:width="{size}px" style:height="{size}px">
	<svg
		data-donut
		width={size}
		height={size}
		viewBox="0 0 {size} {size}"
		role="img"
		aria-label={items.map((i) => `${i.label} ${i.value}`).join(', ')}
		class="-rotate-90"
	>
		<circle data-track cx={size / 2} cy={size / 2} {r} fill="none" stroke={trackColor} stroke-width={thickness} />
		{#each segments as seg, i (items[i].label)}
			{@const len = (seg.end - seg.start) * circ}
			{#if len > 0}
				<circle
					data-segment
					cx={size / 2}
					cy={size / 2}
					{r}
					fill="none"
					stroke="var(--{items[i].tone})"
					stroke-width={thickness}
					stroke-linecap="butt"
					stroke-dasharray="{Math.max(0, len - (segments.length > 1 ? GAP : 0))} {circ}"
					stroke-dashoffset={-seg.start * circ}
				/>
			{/if}
		{/each}
	</svg>
	{#if center}<div class="absolute inset-0 grid place-items-center text-center">{@render center()}</div>{/if}
</div>
