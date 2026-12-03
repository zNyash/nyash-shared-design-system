<script lang="ts">
	import type { Field } from '../../theme/engine';

	type Props = {
		label: string;
		value: number;
		field: Field;
		/** How the value is shown next to the slider. */
		format?: (n: number) => string;
		onchange: (n: number) => void;
	};

	let { label, value, field, format = String, onchange }: Props = $props();
</script>

<label class="grid grid-cols-[64px_minmax(0,1fr)_48px] items-center gap-2 text-label text-muted">
	{label}
	<input
		type="range"
		aria-label={label}
		min={field.min}
		max={field.max}
		step={field.step}
		{value}
		oninput={(e) => onchange(Number(e.currentTarget.value))}
		class="w-full accent-accent"
	/>
	<span class="text-right text-caption text-text tabular-nums">{format(value)}</span>
</label>
