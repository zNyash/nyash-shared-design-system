<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../utils';
	import SegmentedToggle from './SegmentedToggle.svelte';

	type Mode = 'bars' | 'donut';

	type Props = {
		value?: Mode;
		label?: string;
		children: Snippet<[Mode]>;
		class?: string;
	};

	let { value = $bindable('bars'), label = 'Chart type', children, class: className }: Props = $props();
</script>

<div class={cn('flex flex-col gap-3', className)}>
	<SegmentedToggle
		{label}
		class="self-start"
		options={[
			{ value: 'bars', label: 'Bars' },
			{ value: 'donut', label: 'Donut' }
		]}
		bind:value={value as string}
	/>
	{@render children(value)}
</div>
