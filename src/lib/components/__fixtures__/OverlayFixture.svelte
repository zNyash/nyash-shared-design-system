<script lang="ts">
	import Button from '../Button.svelte';
	import Card from '../Card.svelte';
	import Menu from '../Menu.svelte';
	import Modal from '../Modal.svelte';
	import Select from '../Select.svelte';

	let open = $state(false);
	let bank = $state('nubank');
	let deleted = $state(0);
</script>

<Button onclick={() => (open = true)}>Open</Button>
<Modal bind:open title="New expense">
	<Card data-testid="modal-card">inside</Card>
	{#snippet footer()}<Button variant="primary">Save</Button>{/snippet}
</Modal>

<Select
	label="Card"
	items={[
		{ value: 'nubank', label: 'Nubank' },
		{ value: 'inter', label: 'Inter' }
	]}
	bind:value={bank}
/>

<Menu items={[{ label: 'Delete', tone: 'danger', onSelect: () => deleted++ }]}>
	{#snippet trigger(props)}<Button {...props}>Actions</Button>{/snippet}
</Menu>

<output data-testid="state">{open}|{bank}|{deleted}</output>
