<script lang="ts">
	import { CalendarDate } from '@internationalized/date';
	import Combobox from '../Combobox.svelte';
	import DatePicker from '../DatePicker.svelte';
	import MonthPicker from '../MonthPicker.svelte';

	let where = $state('');
	let day = $state<CalendarDate | undefined>(new CalendarDate(2026, 12, 2));
	let month = $state<{ year: number; month: number } | undefined>({ year: 2026, month: 12 });
</script>

<Combobox label="Where" suggestions={['iFood', 'Uber', 'Mercado Livre', 'Farmácia']} bind:value={where} />
<DatePicker label="Purchased" bind:value={day} />
<MonthPicker label="Statement" bind:value={month} />
<button type="button">elsewhere</button>

<output data-testid="state">{where}|{day?.toString()}|{month?.year}-{month?.month}</output>
