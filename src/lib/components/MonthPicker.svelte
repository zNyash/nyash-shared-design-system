<script lang="ts">
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import { above, LEVEL_BG } from '../level';
	import { cn } from '../utils';
	import Button from './Button.svelte';
	import Popover from './Popover.svelte';

	export interface YearMonth {
		year: number;
		/** 1–12 */
		month: number;
	}

	type Props = {
		value?: YearMonth;
		/** Accessible name. */
		label: string;
		locale?: string;
		placeholder?: string;
		id?: string;
		class?: string;
	};

	let {
		value = $bindable(),
		label,
		locale = 'en-US',
		placeholder = 'Pick a month',
		id,
		class: className
	}: Props = $props();

	const own = above();
	let open = $state(false);
	// svelte-ignore state_referenced_locally
	let viewYear = $state(value?.year ?? new Date().getFullYear());

	const short = $derived(
		Array.from({ length: 12 }, (_, i) =>
			new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2000, i, 1)))
		)
	);
	const display = $derived(
		value
			? new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
					new Date(Date.UTC(value.year, value.month - 1, 1))
				)
			: ''
	);

	function pick(month: number) {
		value = { year: viewYear, month };
		open = false;
	}
</script>

<Popover bind:open class="w-56 p-2">
	{#snippet trigger(props)}
		<button
			{...props}
			{id}
			type="button"
			aria-label={display ? `${label}, ${display}` : label}
			class={cn(
				'flex h-(--control-height) w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-control px-(--control-px) text-input outline-none hover:ring-1 hover:ring-accent focus-visible:ring-1 focus-visible:ring-accent',
				LEVEL_BG[own],
				display ? 'text-text' : 'text-muted',
				className
			)}
		>
			<span class="truncate">{display || placeholder}</span>
			<CalendarIcon size={16} aria-hidden="true" class="shrink-0 text-muted" />
		</button>
	{/snippet}

	<div class="mb-2 flex items-center justify-between">
		<Button variant="ghost" iconOnly icon={ChevronLeft} label="Previous year" onclick={() => viewYear--} />
		<span class="text-card-title">{viewYear}</span>
		<Button variant="ghost" iconOnly icon={ChevronRight} label="Next year" onclick={() => viewYear++} />
	</div>
	<div class="grid grid-cols-3 gap-1">
		{#each short as name, i (i)}
			{@const selected = value?.year === viewYear && value?.month === i + 1}
			<button
				type="button"
				onclick={() => pick(i + 1)}
				aria-pressed={selected}
				class={cn(
					'h-(--control-height) cursor-pointer rounded-control text-option outline-none focus-ring',
					selected ? 'bg-accent font-semibold text-on-accent' : 'text-text hover:bg-layer-3'
				)}
			>
				{name}
			</button>
		{/each}
	</div>
</Popover>
