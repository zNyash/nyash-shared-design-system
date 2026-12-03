<script lang="ts">
	import Copy from '@lucide/svelte/icons/copy';
	import { applyVars, Button, Card, DEFAULT_KNOBS, Input, resolveTheme, StatTile } from '#lib';
	import Swatches from './_demo/Swatches.svelte';

	let settings = $state({ ...DEFAULT_KNOBS });
	const vars = $derived(resolveTheme({ id: 'edit', label: 'Edit', knobs: settings }));
	const css = $derived(`:root {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`);
	let copied = $state(false);

	$effect(() => applyVars(vars));

	// The previews follow the sliders live.
	let phone = $state<HTMLIFrameElement>();
	let desktop = $state<HTMLIFrameElement>();
	const frameSrc = `/demo?hue=${DEFAULT_KNOBS.hue}&step=${DEFAULT_KNOBS.step}&k=${DEFAULT_KNOBS.k}`;
	function resync() {
		const message = { type: 'nsds-theme', settings: { ...settings } };
		for (const f of [phone, desktop]) f?.contentWindow?.postMessage(message, location.origin);
	}
	$effect(resync);

	async function copy() {
		await navigator.clipboard?.writeText(css).catch(() => {});
		copied = true;
		setTimeout(() => (copied = false), 1200);
	}

	const sliders = [
		{ key: 'hue', label: 'Hue', min: 0, max: 360, step: 1 },
		{ key: 'step', label: 'Step', min: 2, max: 8, step: 0.5 },
		{ key: 'k', label: 'Chroma k', min: 0.0004, max: 0.0018, step: 0.0001 }
	] as const;
</script>

<svelte:head><title>Tuning · Nyash Shared Design System</title></svelte:head>

<div class="sticky top-0 z-20 flex flex-wrap items-center gap-4 bg-crust px-6 py-2.5 shadow-bar">
	<span class="text-card-title">Tuning</span>
	{#each sliders as s (s.key)}
		<label class="flex items-center gap-2 text-label text-muted">
			{s.label}
			<input
				type="range"
				aria-label={s.label}
				min={s.min}
				max={s.max}
				step={s.step}
				value={settings[s.key]}
				oninput={(e) => (settings[s.key] = Number(e.currentTarget.value))}
				class="w-36 accent-accent"
			/>
			<code class="w-12 font-mono text-[11px] text-text">{settings[s.key]}</code>
		</label>
	{/each}
	<a href="/motion" class="ml-auto text-label text-accent">Motion →</a><a href="/gallery" class="text-label text-accent">Gallery →</a>
</div>

<main class="mx-auto flex max-w-[1200px] flex-col gap-8 p-6">
	<section class="flex flex-col gap-3">
		<div class="flex items-end justify-between gap-4">
			<div>
				<h1 class="text-page-title">Tuning playground</h1>
				<p class="text-caption text-muted">Drag the knobs, then paste this block into the app's CSS.</p>
			</div>
			<Button variant="primary" icon={Copy} onclick={copy}>{copied ? 'Copied' : 'Copy CSS'}</Button>
		</div>
		<pre data-testid="theme-css" class="overflow-auto rounded-container bg-layer-1 p-3 font-mono text-[12px] leading-4">{css}</pre>
	</section>

	<section class="flex flex-col gap-3">
		<h2 class="text-section-title">Layers and colors</h2>
		<Swatches {settings} />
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
				src={frameSrc}
				onload={resync}
				class="h-[720px] w-[360px] shrink-0 rounded-container bg-surface ring-1 ring-layer-4"
			></iframe>
			<iframe
				bind:this={desktop}
				title="Desktop preview"
				src={frameSrc}
				onload={resync}
				class="h-[720px] min-w-[800px] flex-1 rounded-container bg-surface ring-1 ring-layer-4"
			></iframe>
		</div>
	</section>
</main>
