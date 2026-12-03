<script lang="ts">
	import { ACCENT_FIELDS, KNOB_FIELDS, type Knobs } from '../theme/engine';
	import { CUSTOM_ID, type ThemeStore } from '../theme/store.svelte';
	import { cn } from '../utils';
	import Button from './Button.svelte';
	import Field from './Field.svelte';
	import RangeField from './internal/RangeField.svelte';
	import SegmentedToggle from './SegmentedToggle.svelte';
	import Select from './Select.svelte';

	type Props = { theme: ThemeStore; class?: string };

	let { theme, class: className }: Props = $props();

	const custom = $derived(theme.choice.id === CUSTOM_ID);
	const knobKeys = Object.keys(KNOB_FIELDS) as (keyof Knobs)[];
	const items = $derived(theme.options.map((o) => ({ value: o.id, label: o.label })));
	const accent = $derived(theme.choice.accent);
</script>

<!-- The body of a "Theme" card in an app's Settings. The app wraps it in its own Card and title. -->
<div class={cn('flex flex-col gap-3', className)}>
	<p class="text-caption text-muted">This device only.</p>

	<Field label="Preset">
		{#snippet children({ id })}
			<Select
				{id}
				label="Preset"
				{items}
				bind:value={() => theme.choice.id, (v) => v && theme.set(v)}
			/>
		{/snippet}
	</Field>

	{#if custom}
		<div class="flex flex-col gap-2">
			<span class="text-overline text-muted uppercase">Neutral</span>
			{#each knobKeys as key (key)}
				<RangeField
					label={KNOB_FIELDS[key].label}
					field={KNOB_FIELDS[key]}
					value={theme.knobs[key]}
					onchange={(n) => theme.setCustom({ [key]: n })}
				/>
			{/each}
		</div>
	{/if}

	<Field label="Primary color">
		{#snippet children()}
			<SegmentedToggle
				label="Primary color"
				options={[
					{ value: 'preset', label: custom ? 'Follow neutral hue' : 'From preset' },
					{ value: 'custom', label: 'Custom' }
				]}
				bind:value={
					() => (accent ? 'custom' : 'preset'),
					(v) => theme.setAccent(v === 'custom' ? {} : undefined)
				}
			/>
		{/snippet}
	</Field>

	{#if accent}
		<div class="flex flex-col gap-2">
			<RangeField
				label={ACCENT_FIELDS.hue.label}
				field={ACCENT_FIELDS.hue}
				value={accent.hue}
				onchange={(n) => theme.setAccent({ hue: n })}
			/>
			<RangeField
				label={ACCENT_FIELDS.chroma.label}
				field={ACCENT_FIELDS.chroma}
				value={accent.chroma}
				format={(n) => String(Math.round(n * 100))}
				onchange={(n) => theme.setAccent({ chroma: n })}
			/>
		</div>
	{/if}

	<div>
		<Button variant="ghost" onclick={() => theme.reset()}>Reset</Button>
	</div>
</div>
