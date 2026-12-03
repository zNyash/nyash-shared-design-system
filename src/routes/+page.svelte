<script lang="ts">
	import Braces from '@lucide/svelte/icons/braces';
	import Copy from '@lucide/svelte/icons/copy';
	import Import from '@lucide/svelte/icons/import';
	import { Button, Card, DEFAULT_KNOBS, Input, Modal, StatTile, type Knobs } from '#lib';
	import { untrack } from 'svelte';
	import Swatches from './_demo/Swatches.svelte';
	import EditorPanel from './_editor/EditorPanel.svelte';
	import { applyOverrides, exportCss, exportTheme, importCss, type Overrides } from './_editor/editor';

	let overrides = $state<Overrides>({});
	let tick = $state(0);
	const css = $derived(exportCss(overrides));

	// Knobs as numbers, for the swatches' L and C readouts.
	const knobs = $derived.by((): Knobs => {
		const n = (k: keyof Knobs) => {
			const v = parseFloat(overrides[`--${k}`] ?? '');
			return Number.isFinite(v) ? v : DEFAULT_KNOBS[k];
		};
		return { hue: n('hue'), step: n('step'), k: n('k'), base: n('base') };
	});

	// The page and both previews follow every edit live.
	let phone = $state<HTMLIFrameElement>();
	let desktop = $state<HTMLIFrameElement>();
	function resync() {
		const message = { type: 'nsds-vars', vars: $state.snapshot(overrides) };
		for (const f of [phone, desktop]) f?.contentWindow?.postMessage(message, location.origin);
	}
	$effect(() => {
		applyOverrides(overrides);
		resync();
		untrack(() => tick++);
	});
	$effect(() => () => applyOverrides({}));

	let copied = $state('');
	async function copy(what: 'css' | 'theme') {
		const text = what === 'css' ? css : exportTheme(overrides, 'my-theme', 'My theme');
		await navigator.clipboard?.writeText(text).catch(() => {});
		copied = what;
		setTimeout(() => (copied = ''), 1200);
	}

	let importing = $state(false);
	let pasted = $state('');
	function load() {
		overrides = importCss(pasted);
		pasted = '';
		importing = false;
	}
</script>

<svelte:head><title>Theme editor · Nyash Shared Design System</title></svelte:head>

<div class="flex min-h-dvh">
<aside class="sticky top-0 h-dvh w-80 shrink-0 overflow-y-auto bg-crust p-4 shadow-bar">
	<EditorPanel bind:overrides {tick} />
</aside>

<main class="flex min-w-0 flex-1 flex-col gap-8 p-6">
	<section class="flex flex-col gap-3">
		<div class="flex flex-wrap items-end justify-between gap-4">
			<div>
				<h1 class="text-page-title">Theme editor</h1>
				<p class="text-caption text-muted">
					Change anything on the left, then paste the CSS after the theme.css import in the app.
					<a href="/gallery" class="text-accent">Gallery</a> · <a href="/motion" class="text-accent">Motion</a>
				</p>
			</div>
			<div class="flex flex-wrap gap-2">
				<Button variant="ghost" onclick={() => (overrides = {})}>Reset all</Button>
				<Button icon={Import} onclick={() => (importing = true)}>Import</Button>
				<Button icon={Braces} onclick={() => copy('theme')}>{copied === 'theme' ? 'Copied' : 'Copy theme object'}</Button>
				<Button variant="primary" icon={Copy} onclick={() => copy('css')}>{copied === 'css' ? 'Copied' : 'Copy CSS'}</Button>
			</div>
		</div>
		<pre data-testid="theme-css" class="overflow-auto rounded-container bg-layer-1 p-3 font-mono text-[12px] leading-4">{css}</pre>
	</section>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Layers and colors</h2>
		<Swatches settings={knobs} />
	</section>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Nesting: one layer up each time</h2>
		<p class="text-caption text-muted">surface → card (layer-1) → input and button (layer-2) → card (layer-2) → tile (layer-3)</p>
		<Card class="flex flex-col gap-3">
			<div class="flex gap-2"><Input placeholder="Search" /><Button>Filter</Button><Button variant="ghost">Clear</Button></div>
			<Card class="flex gap-2">
				<StatTile label="Nested tile" value="R$ 312,40" />
				<div class="flex items-start gap-2"><Button>Secondary</Button><Button variant="primary">Primary</Button></div>
			</Card>
		</Card>
	</section>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Installment tracker</h2>
		<p class="text-caption text-muted">
			Real pages in frames, so phone and desktop layouts switch for real. Try New, the card picker, the ⋯ menu and Analytics.
		</p>
		<div class="flex flex-wrap items-start gap-6">
			<iframe
				bind:this={phone}
				title="Phone preview"
				src="/demo"
				onload={resync}
				class="h-[720px] w-[360px] shrink-0 rounded-container bg-surface ring-1 ring-layer-4"
			></iframe>
			<iframe
				bind:this={desktop}
				title="Desktop preview"
				src="/demo"
				onload={resync}
				class="h-[720px] min-w-[800px] flex-1 rounded-container bg-surface ring-1 ring-layer-4"
			></iframe>
		</div>
	</section>
</main>
</div>

<Modal bind:open={importing} title="Import CSS">
	<textarea
		aria-label="CSS to import"
		bind:value={pasted}
		rows="10"
		placeholder=":root {'{'} --hue: 250; … {'}'}"
		class="w-full rounded-control bg-layer-3 p-2 font-mono text-[12px] text-text outline-none focus:ring-1 focus:ring-accent"
	></textarea>
	{#snippet footer()}
		<Button variant="primary" onclick={load}>Load</Button>
	{/snippet}
</Modal>
