<script lang="ts">
	import Input from '../Input.svelte';
	import NumberInput from '../NumberInput.svelte';
	import SegmentedToggle from '../SegmentedToggle.svelte';

	let { invalid = false }: { invalid?: boolean } = $props();
	let kind = $state('installment');
	let pay = $state('credit');
	let count = $state(10);
</script>

<Input data-testid="input" placeholder="Search" {invalid} />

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
<NumberInput label="Installments" min={1} max={24} bind:value={count} />

<output data-testid="state">{kind}|{pay}|{count}</output>
