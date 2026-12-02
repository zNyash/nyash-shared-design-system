<script lang="ts">
	import { today, getLocalTimeZone, type CalendarDate } from '@internationalized/date';
	import {
		Button,
		Combobox,
		CurrencyInput,
		DatePicker,
		Field,
		Modal,
		NumberInput,
		SegmentedToggle,
		formatCents,
		toast
	} from '#lib';

	let { open = $bindable(false) }: { open?: boolean } = $props();

	let kind = $state('expense');
	let pay = $state('credit');
	let where = $state('');
	let total = $state(0);
	let count = $state(10);
	let date = $state<CalendarDate | undefined>(today(getLocalTimeZone()));

	// Installment forces credit.
	$effect(() => {
		if (kind === 'installment') pay = 'credit';
	});

	const each = $derived(count > 0 ? Math.floor(total / count) : 0);

	function save() {
		open = false;
		toast(`Saved ${where || 'expense'}`, { description: formatCents(total, 'pt-BR', 'BRL') });
	}
</script>

<Modal bind:open title="New">
	<div class="flex flex-wrap gap-2">
		<SegmentedToggle
			label="Kind"
			options={[
				{ value: 'expense', label: 'Expense' },
				{ value: 'installment', label: 'Installment' }
			]}
			bind:value={kind}
		/>
		<SegmentedToggle
			label="Payment"
			options={[
				{ value: 'credit', label: 'Credit' },
				{ value: 'debit', label: 'Debit', disabled: kind === 'installment' }
			]}
			bind:value={pay}
		/>
	</div>
	<Field label="Where">
		{#snippet children({ id })}
			<Combobox {id} label="Where" placeholder="iFood, Uber…" suggestions={['iFood', 'Uber', 'Mercado Livre', 'Farmácia', 'Steam']} bind:value={where} />
		{/snippet}
	</Field>
	<Field label={kind === 'installment' ? 'Total price' : 'Amount'}>
		{#snippet children({ id })}<CurrencyInput {id} locale="pt-BR" currency="BRL" bind:value={total} />{/snippet}
	</Field>
	{#if kind === 'installment'}
		<div class="grid grid-cols-2 gap-3">
			<Field label="Installments" hint="{formatCents(each, 'pt-BR', 'BRL')} each">
				{#snippet children({ id })}<NumberInput {id} label="Installments" min={1} max={48} bind:value={count} />{/snippet}
			</Field>
			<Field label="Purchased">
				{#snippet children({ id })}<DatePicker {id} label="Purchased" bind:value={date} />{/snippet}
			</Field>
		</div>
	{/if}
	{#snippet footer()}
		<Button onclick={() => (open = false)}>Cancel</Button>
		<Button variant="primary" onclick={save}>Save</Button>
	{/snippet}
</Modal>
