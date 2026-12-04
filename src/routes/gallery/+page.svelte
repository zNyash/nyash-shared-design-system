<script lang="ts">
	import Inbox from '@lucide/svelte/icons/inbox';
	import Plus from '@lucide/svelte/icons/plus';
	import Search from '@lucide/svelte/icons/search';
	import Trash from '@lucide/svelte/icons/trash-2';
	import TriangleAlert from '@lucide/svelte/icons/triangle-alert';
	import X from '@lucide/svelte/icons/x';
	import { CalendarDate } from '@internationalized/date';
	import Ellipsis from '@lucide/svelte/icons/ellipsis';
	import {
		createThemeStore,
		ThemeSettings,
		BarList,
		ChartToggle,
		ColumnChart,
		Combobox,
		DatePicker,
		Donut,
		Menu,
		Modal,
		MonthPicker,
		Popover,
		Select,
		toast,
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
	let modalOpen = $state(false);
	let bank = $state('nubank');
	let where = $state('');
	let day = $state<CalendarDate | undefined>(new CalendarDate(2026, 12, 2));
	let month = $state<{ year: number; month: number } | undefined>({ year: 2026, month: 12 });
	const cats: { label: string; value: number; tone: Tone }[] = [
		{ label: 'Food', value: 612.4, tone: 'cat-1' },
		{ label: 'Shopping', value: 389.9, tone: 'cat-6' },
		{ label: 'Transport', value: 214.3, tone: 'cat-3' },
		{ label: 'Bills', value: 180, tone: 'cat-5' }
	];
	const brl = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;
	// Picking a theme here recolors the gallery (saved in this browser only).
	const theme = createThemeStore({ key: 'nsds.gallery.theme' });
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
					<ListRow onclick={() => {}} icon="99" tone="cat-3" title="Pra casa" titleNote="99" caption="Transport · Credit" amount="R$ 31,90" />
					<ListRow icon="Uber" tone="cat-3" title="Uber (not clickable)" caption="Transport · Debit" amount="R$ 23,40" />
				</ListGroup>
			</Card>
			<Card><EmptyState icon={Inbox} title="No purchases yet" caption="Add your first expense with New.">{#snippet action()}<Button variant="primary" icon={Plus}>New</Button>{/snippet}</EmptyState></Card>
		</div>
		<Card><PageHeader title="Page header">{#snippet actions()}<Button variant="primary" icon={Plus}>New</Button>{/snippet}</PageHeader></Card>
	{/snippet}
	{@render section('Lists and layout', lists)}
	{#snippet overlays()}
		<div class="flex flex-wrap items-center gap-2">
			<Button variant="primary" onclick={() => (modalOpen = true)}>Open modal (sheet on phones)</Button>
			<Popover>
				{#snippet trigger(props)}<Button {...props}>Popover</Button>{/snippet}
				<p class="mb-2 text-body">Popover content sits on layer-2.</p>
				<Card>Card inside → layer-3</Card>
			</Popover>
			<Menu items={[{ label: 'Edit', onSelect: () => {} }, { label: 'Delete', icon: Trash, tone: 'danger', onSelect: () => {} }]}>
				{#snippet trigger(props)}<Button {...props} variant="ghost" iconOnly icon={Ellipsis} label="More" />{/snippet}
			</Menu>
			<div class="w-40"><Select label="Card" items={[{ value: 'nubank', label: 'Nubank' }, { value: 'inter', label: 'Inter' }]} bind:value={bank} /></div>
			<Button onclick={() => toast('Saved iFood', { description: 'R$ 48,90 · Credit' })}>Toast</Button>
		</div>
		<Modal bind:open={modalOpen} title="New expense">
			<Field label="Where">{#snippet children({ id })}<Input {id} placeholder="iFood" />{/snippet}</Field>
			<Card>A card inside the modal is layer-3.</Card>
			{#snippet footer()}<Button onclick={() => (modalOpen = false)}>Cancel</Button><Button variant="primary" onclick={() => (modalOpen = false)}>Save</Button>{/snippet}
		</Modal>
	{/snippet}
	{@render section('Overlays', overlays)}

	{#snippet pickers()}
		<Card class="grid gap-3 md:grid-cols-3">
			<Field label="Where (type “m” or “farm”)">{#snippet children({ id })}<Combobox {id} label="Where" suggestions={['iFood', 'Uber', 'Mercado Livre', 'Farmácia']} bind:value={where} />{/snippet}</Field>
			<Field label="Purchased">{#snippet children({ id })}<DatePicker {id} label="Purchased" bind:value={day} />{/snippet}</Field>
			<Field label="Statement">{#snippet children({ id })}<MonthPicker {id} label="Statement" bind:value={month} />{/snippet}</Field>
		</Card>
	{/snippet}
	{@render section('Pickers', pickers)}

	{#snippet charts()}
		<div class="grid gap-3 md:grid-cols-2">
			<Card>
				<ChartToggle>
					{#snippet children(mode)}
						{#if mode === 'bars'}<BarList items={cats} format={brl} />{:else}<Donut items={cats}>{#snippet center()}<span class="text-value-sm">R$ 1.382</span>{/snippet}</Donut>{/if}
					{/snippet}
				</ChartToggle>
			</Card>
			<Card><ColumnChart format={brl} items={[{ label: 'Jan', value: 1240 }, { label: 'Feb', value: 1110 }, { label: 'Mar', value: 1020 }, { label: 'Apr', value: 830 }, { label: 'May', value: 640 }, { label: 'Jun', value: 380 }]} /></Card>
		</div>
		<p class="text-caption text-muted">The app shell (sidebar / tab bar / floating New) is shown live on the <a class="text-accent" href="/demo">demo page</a> and in the playground's frames.</p>
	{/snippet}
	{@render section('Charts and shell', charts)}

	{#snippet themeSettings()}
		<Card class="flex max-w-md flex-col gap-3">
			<h3 class="text-card-title">Theme</h3>
			<ThemeSettings {theme} />
		</Card>
	{/snippet}
	{@render section('Theme settings', themeSettings)}
</main>
