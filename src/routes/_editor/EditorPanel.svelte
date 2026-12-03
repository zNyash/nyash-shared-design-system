<script lang="ts">
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import { Button, COLOR_TOKENS, KNOB_FIELDS, TEXT_ROLES, TEXT_STYLES, TOKENS, type Knobs } from '#lib';
	import RangeField from '#lib/components/internal/RangeField.svelte';
	import { tokenDefault, type Overrides } from './editor';

	/** `tick` changes after every apply, so the colors below re-read. */
	let { overrides = $bindable(), tick }: { overrides: Overrides; tick: number } = $props();

	// Colors are read from the page, which only has its styles once fully loaded (in dev, Vite adds them late).
	let loaded = $state(false);
	$effect(() => {
		const done = () => setTimeout(() => (loaded = true));
		if (document.readyState === 'complete') done();
		else addEventListener('load', done, { once: true });
	});

	const byName = new Map(TOKENS.map((t) => [t.name as string, t]));
	const label = (name: string) => byName.get(name)?.label ?? name;
	const knobKeys = Object.keys(KNOB_FIELDS) as (keyof Knobs)[];
	const shapes = TOKENS.filter((t) => t.group === 'shape');

	function set(name: string, value: string) {
		overrides = { ...overrides, [name]: value };
	}
	function clear(name: string) {
		const { [name]: _, ...rest } = overrides;
		overrides = rest;
	}

	/** A token's value from the overrides or theme.css defaults, following `var(--…)` references. */
	function current(name: string): string {
		const v = overrides[name] ?? tokenDefault(name);
		const ref = v.match(/^var\((--[a-z0-9-]+)\)$/);
		return ref ? current(ref[1]) : v;
	}

	/** The current color of a token as #rrggbb, for the native color picker. */
	function hex(name: string): string {
		void tick;
		if (!loaded) return '#000000';
		const probe = document.createElement('div');
		probe.style.background = `var(${name})`;
		document.body.append(probe);
		const color = getComputedStyle(probe).backgroundColor;
		probe.remove();
		const ctx = document.createElement('canvas').getContext('2d');
		if (!ctx) return '#000000';
		ctx.fillStyle = color;
		ctx.fillRect(0, 0, 1, 1);
		const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
		return '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('');
	}

	const field =
		'h-(--control-height) min-w-0 rounded-control bg-layer-1 px-2 text-input text-text outline-none hover:ring-1 hover:ring-accent focus:ring-1 focus:ring-accent';
</script>

{#snippet heading(text: string)}
	<h2 class="text-overline text-muted uppercase">{text}</h2>
{/snippet}

{#snippet number(name: string, unit: string)}
	<input
		type="number"
		aria-label={label(name)}
		class="{field} w-full"
		value={parseFloat(current(name))}
		oninput={(e) => {
			const v = e.currentTarget.value;
			if (v === '') clear(name);
			else set(name, `${v}${unit}`);
		}}
	/>
{/snippet}

<div class="flex flex-col gap-6">
	<section class="flex flex-col gap-2">
		{@render heading('Knobs')}
		{#each knobKeys as key (key)}
			<RangeField
				label={KNOB_FIELDS[key].label}
				field={KNOB_FIELDS[key]}
				value={Number(overrides[`--${key}`] ?? tokenDefault(`--${key}`))}
				onchange={(n) => set(`--${key}`, String(n))}
			/>
		{/each}
	</section>

	<section class="flex flex-col gap-2">
		{@render heading('Colors')}
		<p class="text-caption text-muted">Empty = generated from the knobs. Any CSS color works.</p>
		{#each COLOR_TOKENS as token (token)}
			{@const name = `--${token}`}
			<div class="grid grid-cols-[20px_minmax(0,1fr)_28px_28px] items-center gap-2">
				<span class="size-5 rounded-control ring-1 ring-layer-4" style:background="var({name})"></span>
				<input
					type="text"
					aria-label={label(name)}
					placeholder={label(name)}
					class={field}
					value={overrides[name] ?? ''}
					oninput={(e) => (e.currentTarget.value.trim() ? set(name, e.currentTarget.value) : clear(name))}
				/>
				<input
					type="color"
					aria-label="{label(name)} picker"
					class="h-(--control-height) w-7 cursor-pointer rounded-control bg-transparent"
					value={hex(name)}
					oninput={(e) => set(name, e.currentTarget.value)}
				/>
				{#if name in overrides}
					<Button variant="ghost" iconOnly icon={RotateCcw} label="Reset {label(name)}" onclick={() => clear(name)} />
				{/if}
			</div>
		{/each}
	</section>

	<section class="flex flex-col gap-2">
		{@render heading('Shape and size')}
		{#each shapes as t (t.name)}
			<label class="grid grid-cols-[minmax(0,1fr)_72px] items-center gap-2 text-label text-muted">
				{t.label}
				{@render number(t.name, 'px')}
			</label>
		{/each}
	</section>

	<section class="flex flex-col gap-2">
		{@render heading('Text')}
		<p class="text-caption text-muted">Size / line height (px) / weight. Roles follow the scale unless set.</p>
		{#each [...TEXT_STYLES, ...TEXT_ROLES] as name, i (name)}
			{#if i === TEXT_STYLES.length}<span class="pt-2 text-label text-muted">Roles</span>{/if}
			<div class="grid grid-cols-[minmax(0,1fr)_52px_52px_60px] items-center gap-1.5">
				<span class="truncate text-label text-muted">{name}</span>
				{@render number(`--text-${name}-size`, 'px')}
				{@render number(`--text-${name}-line-height`, 'px')}
				{@render number(`--text-${name}-weight`, '')}
			</div>
		{/each}
	</section>
</div>
