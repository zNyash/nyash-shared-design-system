<script lang="ts">
	import type { Component } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { above, LEVEL_BG } from '../level';
	import { cn } from '../utils';

	type Props = Omit<HTMLInputAttributes, 'class' | 'value'> & {
		value?: string;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		icon?: Component<any>;
		/** Shows a danger ring at rest. */
		invalid?: boolean;
		class?: string;
	};

	let {
		value = $bindable(''),
		icon: Icon,
		invalid = false,
		class: className,
		...rest
	}: Props = $props();

	const own = above();
</script>

<div class={cn('relative w-full', className)}>
	{#if Icon}
		<Icon
			size={16}
			aria-hidden="true"
			class="pointer-events-none absolute top-1.5 left-2 text-muted"
		/>
	{/if}
	<input
		bind:value
		aria-invalid={invalid || undefined}
		class={cn(
			'h-(--control-height) w-full min-w-0 rounded-control px-(--control-px) text-input text-text outline-none placeholder:text-muted',
			LEVEL_BG[own],
			Icon && 'pl-8',
			invalid
				? 'ring-1 ring-danger'
				: 'hover:ring-1 hover:ring-accent focus:ring-1 focus:ring-accent'
		)}
		{...rest}
	/>
</div>
