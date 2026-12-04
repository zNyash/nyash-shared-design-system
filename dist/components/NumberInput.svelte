<script lang="ts">
	import Minus from '@lucide/svelte/icons/minus';
	import Plus from '@lucide/svelte/icons/plus';
	import { above, LEVEL_BG, setLevel } from '../level';
	import { cn } from '../utils';
	import Button from './Button.svelte';

	type Props = {
		value?: number;
		min?: number;
		max?: number;
		label: string;
		id?: string;
		class?: string;
	};

	let {
		value = $bindable(1),
		min = 1,
		max = 99,
		label,
		id,
		class: className
	}: Props = $props();

	const own = above();
	setLevel(own); // the +/- buttons sit one layer above this control

	const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n)));

	function commit(e: Event & { currentTarget: HTMLInputElement }) {
		const n = e.currentTarget.valueAsNumber;
		value = clamp(Number.isNaN(n) ? min : n);
		e.currentTarget.value = String(value);
	}
</script>

<div
	class={cn(
		'inline-flex h-(--control-height) items-center rounded-control hover:ring-1 hover:ring-accent focus-within:ring-1 focus-within:ring-accent',
		LEVEL_BG[own],
		className
	)}
>
	<Button variant="ghost" iconOnly icon={Minus} label="Decrease" onclick={() => (value = clamp(value - 1))} />
	<input
		{id}
		type="number"
		inputmode="numeric"
		aria-label={label}
		{min}
		{max}
		value={value}
		onchange={commit}
		class="w-10 [appearance:textfield] bg-transparent text-center text-input text-text outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
	/>
	<Button variant="ghost" iconOnly icon={Plus} label="Increase" onclick={() => (value = clamp(value + 1))} />
</div>
