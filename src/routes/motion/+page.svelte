<script lang="ts">
	import { CalendarDate } from '@internationalized/date';
	import Ellipsis from '@lucide/svelte/icons/ellipsis';
	import Trash from '@lucide/svelte/icons/trash-2';
	import {
		Button,
		Card,
		Combobox,
		DatePicker,
		Field,
		Input,
		Menu,
		Modal,
		Popover,
		SegmentedToggle,
		Select,
		toast
	} from '#lib';

	// Every knob is a CSS variable from theme.css; this page writes them on :root live.
	const knobs = [
		{ name: '--motion-fast', label: 'Fast (popovers, menus, selects, fades)', min: 50, max: 400, step: 10, unit: 'ms', value: 150 },
		{ name: '--motion-dialog', label: 'Dialog (desktop modal)', min: 50, max: 500, step: 10, unit: 'ms', value: 200 },
		{ name: '--motion-drawer', label: 'Drawer (phone modal)', min: 100, max: 800, step: 10, unit: 'ms', value: 500 },
		{ name: '--motion-slide', label: 'Toggle indicator', min: 50, max: 500, step: 10, unit: 'ms', value: 180 },
		{ name: '--motion-zoom', label: 'Starts at scale', min: 0.8, max: 1, step: 0.01, unit: '', value: 0.95 },
		{ name: '--motion-offset', label: 'Slides in from (px)', min: 0, max: 24, step: 1, unit: 'px', value: 8 }
	];
	let values = $state(Object.fromEntries(knobs.map((k) => [k.name, k.value])) as Record<string, number>);
	let slowmo = $state(false);

	const css = $derived(
		`:root {\n${knobs.map((k) => `  ${k.name}: ${values[k.name]}${k.unit};`).join('\n')}\n}`
	);

	$effect(() => {
		const root = document.documentElement.style;
		for (const k of knobs) {
			const v = values[k.name] * (slowmo && k.unit === 'ms' ? 5 : 1);
			root.setProperty(k.name, `${v}${k.unit}`);
		}
		return () => {
			knobs.forEach((k) => root.removeProperty(k.name));
		};
	});

	let kind = $state('expense');
	let pay = $state('credit');
	let open = $state(false);
	let bank = $state('nubank');
	let where = $state('');
	let day = $state<CalendarDate | undefined>(new CalendarDate(2026, 12, 2));
</script>

<svelte:head><title>Motion · Nyash Shared Design System</title></svelte:head>

<main class="mx-auto flex max-w-[1000px] flex-col gap-8 p-6">
	<div class="flex items-end justify-between gap-4">
		<div>
			<h1 class="text-page-title">Motion</h1>
			<p class="text-caption text-muted">Real components with shadcn's animations. Drag the knobs, try each one, then copy the block into theme.css.</p>
		</div>
		<nav class="flex gap-3 text-label"><a class="text-accent" href="/">Theme editor</a><a class="text-accent" href="/gallery">Gallery</a></nav>
	</div>

	<Card class="grid gap-x-6 gap-y-2 md:grid-cols-2">
		{#each knobs as k (k.name)}
			<label class="flex items-center justify-between gap-3 text-label text-muted">
				<span class="truncate">{k.label}</span>
				<span class="flex items-center gap-2">
					<input type="range" aria-label={k.label} min={k.min} max={k.max} step={k.step} bind:value={values[k.name]} class="w-32 accent-accent" />
					<code class="w-14 text-right font-mono text-[11px] text-text">{values[k.name]}{k.unit}</code>
				</span>
			</label>
		{/each}
		<label class="flex items-center gap-2 text-label text-muted">
			<input type="checkbox" bind:checked={slowmo} class="accent-accent" /> Slow motion (×5 durations, for checking)
		</label>
	</Card>
	<pre class="overflow-auto rounded-container bg-layer-1 p-3 font-mono text-[12px] leading-4">{css}</pre>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Tabs</h2>
		<p class="text-caption text-muted">The selected background slides and resizes. Pick Installment: Debit fades to disabled (150ms).</p>
		<Card class="flex flex-wrap gap-2">
			<SegmentedToggle label="Kind" options={[{ value: 'expense', label: 'Expense' }, { value: 'installment', label: 'Installment' }]} bind:value={kind} />
			<SegmentedToggle label="Payment" options={[{ value: 'credit', label: 'Credit' }, { value: 'debit', label: 'Debit', disabled: kind === 'installment' }]} bind:value={pay} />
		</Card>
	</section>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Modal</h2>
		<p class="text-caption text-muted">Desktop: fades and zooms in from 95% (200ms). Make the window narrower than 768px to see the phone drawer slide up (500ms).</p>
		<div><Button variant="primary" onclick={() => (open = true)}>Open modal</Button></div>
		<Modal bind:open title="New expense">
			<Field label="Where">{#snippet children({ id })}<Input {id} placeholder="iFood" />{/snippet}</Field>
			{#snippet footer()}<Button onclick={() => (open = false)}>Cancel</Button><Button variant="primary" onclick={() => (open = false)}>Save</Button>{/snippet}
		</Modal>
	</section>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Dropdowns</h2>
		<p class="text-caption text-muted">Fade and zoom in from 95%, sliding 8px from the trigger.</p>
		<div class="flex flex-wrap items-center gap-2">
			<div class="w-40"><Select label="Card" items={[{ value: 'nubank', label: 'Nubank' }, { value: 'inter', label: 'Inter' }, { value: 'c6', label: 'C6 Bank' }]} bind:value={bank} /></div>
			<Menu items={[{ label: 'Edit', onSelect: () => {} }, { label: 'Duplicate', onSelect: () => {} }, { label: 'Delete', icon: Trash, tone: 'danger', onSelect: () => {} }]}>
				{#snippet trigger(props)}<Button {...props} variant="ghost" iconOnly icon={Ellipsis} label="More" />{/snippet}
			</Menu>
		</div>
	</section>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Popovers</h2>
		<p class="text-caption text-muted">Both modes fade and zoom in from the trigger. Hover mode closes 120ms after you leave.</p>
		<div class="flex flex-wrap items-center gap-2">
			<Popover>
				{#snippet trigger(props)}<Button {...props}>Click me</Button>{/snippet}
				<p class="text-body">A click popover.</p>
			</Popover>
			<Popover mode="hover">
				{#snippet trigger(props)}<Button {...props}>Hover me</Button>{/snippet}
				<p class="text-body">A hover popover.</p>
			</Popover>
			<div class="w-48"><DatePicker label="Purchased" bind:value={day} /></div>
		</div>
	</section>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Autocomplete and toast</h2>
		<div class="flex flex-wrap items-end gap-2">
			<div class="w-56"><Combobox label="Where" placeholder="Type m or farm" suggestions={['iFood', 'Uber', 'Mercado Livre', 'Farmácia']} bind:value={where} /></div>
			<Button onclick={() => toast('Saved iFood', { description: 'R$ 48,90 · Credit' })}>Toast</Button>
		</div>
	</section>
</main>
