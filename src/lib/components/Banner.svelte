<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import { TONE_TINT, type Tone } from '../tone';
	import { cn } from '../utils';

	type Props = {
		tone?: Tone;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		icon?: Component<any>;
		class?: string;
		children: Snippet;
	};

	let { tone = 'warning', icon: Icon, class: className, children }: Props = $props();
</script>

<div
	role="status"
	class={cn(
		'flex items-start gap-2 rounded-control px-(--control-px) py-2 tint-outline',
		TONE_TINT[tone],
		className
	)}
>
	{#if Icon}<Icon size={16} aria-hidden="true" class="mt-px shrink-0" />{/if}
	<div class="min-w-0 text-body text-text">{@render children()}</div>
</div>
