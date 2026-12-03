<script lang="ts">
	import Button from '../Button.svelte';
	import Menu from '../Menu.svelte';
	import Modal from '../Modal.svelte';
	import Popover from '../Popover.svelte';
	import SegmentedToggle from '../SegmentedToggle.svelte';
	import Select from '../Select.svelte';
	import Toaster from '../Toaster.svelte';

	let kind = $state('expense');
	let pay = $state('credit');
	let open = $state(false);
	let bank = $state('nubank');
</script>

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

<Button onclick={() => (open = true)}>Open</Button>
<Modal bind:open title="New">body</Modal>

<Select label="Card" items={[{ value: 'nubank', label: 'Nubank' }, { value: 'inter', label: 'Inter' }]} bind:value={bank} />

<Menu items={[{ label: 'Edit', onSelect: () => {} }]}>
	{#snippet trigger(props)}<Button {...props}>Actions</Button>{/snippet}
</Menu>

<Popover>
	{#snippet trigger(props)}<Button {...props}>Click popover</Button>{/snippet}
	<p>clicked</p>
</Popover>

<Popover mode="hover">
	{#snippet trigger(props)}<Button {...props}>Hover popover</Button>{/snippet}
	<p>hovered</p>
</Popover>

<Toaster />
