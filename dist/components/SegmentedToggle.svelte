<script lang="ts">
	import { RadioGroup } from 'bits-ui';
	import { tick } from 'svelte';
	import { above, LEVEL_BG } from '../level';
	import { cn } from '../utils';

	export interface SegmentOption {
		value: string;
		label: string;
		disabled?: boolean;
	}

	type Props = {
		options: SegmentOption[];
		value?: string;
		/** Accessible name for the group. */
		label: string;
		class?: string;
	};

	let { options, value = $bindable(), label, class: className }: Props = $props();

	const own = above();
	const selected = above(2);

	let root = $state<HTMLElement | null>(null);
	let indicator = $state({ x: 0, w: 0, visible: false });
	// The first placement must not slide in from the left edge.
	let ready = $state(false);

	/** Moves the indicator onto the checked segment. Returns false if it isn't laid out yet. */
	function place(): boolean {
		const el = root?.querySelector<HTMLElement>('[role="radio"][data-state="checked"]');
		if (!el || !el.offsetWidth) {
			indicator = { ...indicator, visible: false };
			return false;
		}
		indicator = { x: el.offsetLeft, w: el.offsetWidth, visible: true };
		// Only start animating after the first real placement, so it never slides in from 0.
		// A timer, not requestAnimationFrame: rAF never fires in background tabs/iframes.
		if (!ready) setTimeout(() => (ready = true), 50);
		return true;
	}

	$effect(() => {
		void value;
		void options;
		let tries = 0;
		const attempt = () => {
			if (!place() && tries++ < 20) setTimeout(attempt, 16);
		};
		tick().then(attempt);
	});

	$effect(() => {
		if (!root) return;
		const ro = new ResizeObserver(place);
		ro.observe(root);
		return () => ro.disconnect();
	});
</script>

<RadioGroup.Root
	bind:ref={root}
	bind:value
	orientation="horizontal"
	aria-label={label}
	class={cn('relative inline-flex gap-0.5 rounded-control p-0.5', LEVEL_BG[own], className)}
>
	<span
		data-indicator
		aria-hidden="true"
		class={cn(
			'pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-control',
			LEVEL_BG[selected],
			ready && 'transition-[translate,width] duration-(--motion-slide) ease-(--motion-ease)',
			!indicator.visible && 'opacity-0'
		)}
		style:width="{indicator.w}px"
		style:translate="{indicator.x}px"
	></span>
	{#each options as option (option.value)}
		<RadioGroup.Item
			value={option.value}
			disabled={option.disabled}
			class={cn(
				'relative cursor-pointer rounded-control px-2.5 py-[3px] text-body font-medium outline-none focus-ring',
				'transition-[opacity,color] duration-(--motion-fast) ease-(--motion-ease) disabled:cursor-default disabled:opacity-50',
				option.value === value ? 'text-text' : 'text-muted hover:text-text'
			)}
		>
			{option.label}
		</RadioGroup.Item>
	{/each}
</RadioGroup.Root>
