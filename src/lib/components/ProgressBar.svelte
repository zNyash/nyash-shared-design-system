<script lang="ts">
	import { above, LEVEL_BG } from '../level';
	import { TONE_BG, type Tone } from '../tone';
	import { cn } from '../utils';

	type Props = {
		/** 0…1, clamped. */
		value: number;
		tone?: Tone;
		label?: string;
		class?: string;
	};

	let { value, tone = 'accent', label, class: className }: Props = $props();

	const own = above();
	const pct = $derived(Math.round(Math.min(1, Math.max(0, value || 0)) * 100));
</script>

<div
	role="progressbar"
	aria-label={label}
	aria-valuemin={0}
	aria-valuemax={100}
	aria-valuenow={pct}
	class={cn('h-1 w-full overflow-hidden rounded-small', LEVEL_BG[own], className)}
>
	<div class={cn('h-full', TONE_BG[tone])} style:width="{pct}%"></div>
</div>
