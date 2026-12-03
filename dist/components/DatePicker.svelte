<script lang="ts">
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import { getLocalTimeZone, type CalendarDate } from '@internationalized/date';
	import { Calendar } from 'bits-ui';
	import { above, LEVEL_BG } from '../level';
	import { cn } from '../utils';
	import Popover from './Popover.svelte';

	type Props = {
		value?: CalendarDate;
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
		placeholder = 'Pick a date',
		id,
		class: className
	}: Props = $props();

	const own = above();
	let open = $state(false);

	const display = $derived(
		value
			? new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(value.toDate(getLocalTimeZone()))
			: ''
	);
	const navButton =
		'flex size-(--control-height) cursor-pointer items-center justify-center rounded-control text-muted outline-none hover:bg-layer-3 hover:text-text focus-ring';
</script>

<Popover bind:open class="p-2">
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

	<Calendar.Root
		type="single"
		bind:value
		{locale}
		weekdayFormat="short"
		fixedWeeks
		onValueChange={() => (open = false)}
	>
		{#snippet children({ months, weekdays })}
			<Calendar.Header class="mb-1 flex items-center justify-between">
				<Calendar.PrevButton class={navButton}><ChevronLeft size={16} /></Calendar.PrevButton>
				<Calendar.Heading class="text-card-title" />
				<Calendar.NextButton class={navButton}><ChevronRight size={16} /></Calendar.NextButton>
			</Calendar.Header>
			{#each months as month (month.value.toString())}
				<Calendar.Grid class="border-collapse">
					<Calendar.GridHead>
						<Calendar.GridRow class="flex">
							{#each weekdays as day (day)}
								<Calendar.HeadCell class="w-(--control-height) text-center text-caption text-muted">
									{day.slice(0, 2)}
								</Calendar.HeadCell>
							{/each}
						</Calendar.GridRow>
					</Calendar.GridHead>
					<Calendar.GridBody>
						{#each month.weeks as week, w (w)}
							<Calendar.GridRow class="flex">
								{#each week as date (date.toString())}
									<Calendar.Cell {date} month={month.value} class="p-0">
										<Calendar.Day
											class="flex size-(--control-height) cursor-pointer items-center justify-center rounded-control text-option text-text outline-none select-none hover:bg-layer-3 focus-ring data-disabled:pointer-events-none data-outside-month:text-muted/50 data-selected:bg-accent data-selected:font-semibold data-selected:text-on-accent data-today:underline data-today:underline-offset-2"
										/>
									</Calendar.Cell>
								{/each}
							</Calendar.GridRow>
						{/each}
					</Calendar.GridBody>
				</Calendar.Grid>
			{/each}
		{/snippet}
	</Calendar.Root>
</Popover>
