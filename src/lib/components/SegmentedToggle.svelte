<script lang="ts">
	import { RadioGroup } from 'bits-ui';
	import { above, LEVEL_BG, LEVEL_HOVER_BG } from '../level';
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
</script>

<RadioGroup.Root
	bind:value
	orientation="horizontal"
	aria-label={label}
	class={cn('inline-flex gap-0.5 rounded-control p-0.5', LEVEL_BG[own], className)}
>
	{#each options as option (option.value)}
		<RadioGroup.Item
			value={option.value}
			disabled={option.disabled}
			class={cn(
				'cursor-pointer rounded-control px-2.5 py-[3px] text-body font-medium outline-none focus-ring disabled:cursor-default disabled:opacity-50',
				option.value === value
					? cn(LEVEL_BG[selected], 'text-text')
					: cn('text-muted hover:text-text', !option.disabled && LEVEL_HOVER_BG[selected])
			)}
		>
			{option.label}
		</RadioGroup.Item>
	{/each}
</RadioGroup.Root>
