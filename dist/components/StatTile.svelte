<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Tone } from '../tone';
	import { cn } from '../utils';
	import Card from './Card.svelte';
	import ProgressBar from './ProgressBar.svelte';

	type Props = HTMLAttributes<HTMLDivElement> & {
		label: string;
		value: string;
		size?: 'lg' | 'sm';
		progress?: number;
		progressTone?: Tone;
		caption?: string;
		ring?: boolean;
		class?: string;
	};

	let {
		label,
		value,
		size = 'sm',
		progress,
		progressTone = 'accent',
		caption,
		ring = false,
		class: className,
		...rest
	}: Props = $props();
</script>

<Card {ring} class={cn('flex min-w-0 flex-col gap-1', className)} {...rest}>
	<span class="truncate text-label text-muted">{label}</span>
	<span class={cn('truncate', size === 'lg' ? 'text-value' : 'text-value-sm')}>{value}</span>
	{#if progress !== undefined}
		<ProgressBar value={progress} tone={progressTone} label={label} class="my-1" />
	{/if}
	{#if caption}<span class="text-caption text-muted">{caption}</span>{/if}
</Card>
