<script lang="ts">
	import Inbox from '@lucide/svelte/icons/inbox';
	import Plus from '@lucide/svelte/icons/plus';
	import Search from '@lucide/svelte/icons/search';
	import Trash from '@lucide/svelte/icons/trash-2';
	import TriangleAlert from '@lucide/svelte/icons/triangle-alert';
	import X from '@lucide/svelte/icons/x';
	import {
		Badge,
		Banner,
		Button,
		Card,
		CurrencyInput,
		EmptyState,
		Field,
		Input,
		ListGroup,
		ListRow,
		NumberInput,
		PageHeader,
		ProgressBar,
		SegmentedToggle,
		StatTile,
		type Tone
	} from '#lib';

	const tones: Tone[] = ['accent', 'danger', 'warning', 'success', 'cat-1', 'cat-2', 'cat-3', 'cat-4', 'cat-5', 'cat-6', 'cat-7', 'cat-8'];
	let kind = $state('installment');
	let pay = $state('credit');
	let count = $state(10);
	let cents = $state(124050);
</script>

<svelte:head><title>Gallery · Nyash Shared Design System</title></svelte:head>

{#snippet section(title: string, body: import('svelte').Snippet)}
	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">{title}</h2>
		{@render body()}
	</section>
{/snippet}

<main class="mx-auto flex max-w-[1100px] flex-col gap-8 p-6">
	<div class="flex items-end justify-between">
		<div>
			<h1 class="text-page-title">Component gallery</h1>
			<p class="text-caption text-muted">
				Rest, disabled, invalid and selected are shown side by side. Hover and Tab through the page to see hover and keyboard-focus states.
			</p>
		</div>
		<a href="/" class="text-label text-accent">← Tuning</a>
	</div>

	{#snippet buttons()}
		{#each [false, true] as inCard (inCard)}
			{#snippet row()}
				<div class="flex flex-wrap items-center gap-2">
					<Button variant="primary" icon={Plus}>New</Button>
					<Button>Secondary</Button>
					<Button variant="ghost">Ghost</Button>
					<Button variant="danger" icon={Trash}>Delete</Button>
					<Button variant="soft" tone="danger">Soft danger</Button>
					<Button variant="soft">Soft</Button>
					<Button iconOnly icon={X} label="Close" />
					<Button variant="primary" disabled>Disabled</Button>
					<Button disabled>Disabled</Button>
				</div>
			{/snippet}
			{#if inCard}<Card>{@render row()}</Card>{:else}{@render row()}{/if}
		{/each}
	{/snippet}
	{@render section('Buttons (page, then inside a card)', buttons)}

	{#snippet inputs()}
		<Card class="grid gap-3 md:grid-cols-2">
			<Field label="Where">{#snippet children({ id })}<Input {id} placeholder="iFood, Uber…" />{/snippet}</Field>
			<Field label="Search">{#snippet children({ id })}<Input {id} icon={Search} placeholder="Search purchases" />{/snippet}</Field>
			<Field label="Invalid" error="Required">{#snippet children({ id })}<Input {id} invalid />{/snippet}</Field>
			<Field label="Disabled" hint="Hints sit under the control">{#snippet children({ id })}<Input {id} disabled value="Locked" />{/snippet}</Field>
			<Field label="Total price">{#snippet children({ id })}<CurrencyInput {id} locale="pt-BR" currency="BRL" bind:value={cents} />{/snippet}</Field>
			<Field label="Installments">{#snippet children({ id })}<NumberInput {id} label="Installments" min={1} max={24} bind:value={count} />{/snippet}</Field>
			<div class="flex flex-col gap-2">
				<SegmentedToggle label="Kind" options={[{ value: 'expense', label: 'Expense' }, { value: 'installment', label: 'Installment' }]} bind:value={kind} />
				<SegmentedToggle label="Payment" options={[{ value: 'credit', label: 'Credit' }, { value: 'debit', label: 'Debit', disabled: kind === 'installment' }]} bind:value={pay} />
			</div>
		</Card>
	{/snippet}
	{@render section('Inputs', inputs)}

	{#snippet display()}
		<div class="flex flex-wrap gap-1.5">{#each tones as t (t)}<Badge tone={t}>{t}</Badge>{/each}</div>
		<div class="grid gap-2 md:grid-cols-2">
			<Banner icon={TriangleAlert}>Nubank statement closes in <b>3 days</b>.</Banner>
			<Banner tone="danger" icon={TriangleAlert}>Over your limit by <b>R$ 210,00</b>.</Banner>
		</div>
		<div class="grid gap-2 md:grid-cols-3">
			<ProgressBar value={0.62} label="62%" />
			<ProgressBar value={0.9} tone="warning" label="90%" />
			<ProgressBar value={1.2} tone="danger" label="over" />
		</div>
		<div class="grid gap-2 md:grid-cols-3">
			<StatTile label="This statement" value="R$ 1.240,50" size="lg" progress={0.62} caption="of R$ 2.000,00" />
			<StatTile label="Debit this month" value="R$ 312,40" />
			<StatTile label="Opt-in ring (selectable)" value="R$ 8.930,00" ring />
		</div>
	{/snippet}
	{@render section('Display', display)}

	{#snippet lists()}
		<div class="grid gap-3 md:grid-cols-2">
			<Card>
				<ListGroup label="Today">
					<ListRow href="#a" icon="iFood" tone="cat-1" title="iFood" caption="Food · Credit" amount="R$ 48,90" />
					<ListRow onclick={() => {}} icon="Mercado Livre Marketplace Eletrônicos" tone="cat-6" title="Mercado Livre Marketplace Eletrônicos Ltda" caption="Shopping · Credit · 1/10" amount="R$ 389,90" />
					<ListRow icon="Uber" tone="cat-3" title="Uber (not clickable)" caption="Transport · Debit" amount="R$ 23,40" />
				</ListGroup>
			</Card>
			<Card><EmptyState icon={Inbox} title="No purchases yet" caption="Add your first expense with New.">{#snippet action()}<Button variant="primary" icon={Plus}>New</Button>{/snippet}</EmptyState></Card>
		</div>
		<Card><PageHeader title="Page header">{#snippet actions()}<Button variant="primary" icon={Plus}>New</Button>{/snippet}</PageHeader></Card>
	{/snippet}
	{@render section('Lists and layout', lists)}
</main>
