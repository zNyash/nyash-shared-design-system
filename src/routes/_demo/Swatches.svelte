<script lang="ts">
	import {
		Badge,
		CATEGORY_HUES,
		LAYER_NAMES,
		layerChroma,
		layerLightness,
		STATUS_HUES,
		statusChroma,
		type Knobs,
		type Tone
	} from '#lib';

	let { settings }: { settings: Knobs } = $props();

	const fix = (n: number, d = 3) => Number(n.toFixed(d));
	const statuses = Object.entries(STATUS_HUES) as [keyof typeof STATUS_HUES, number][];
</script>

<div class="flex flex-col gap-4">
	<div class="grid grid-cols-7 gap-0.5">
		{#each LAYER_NAMES as name, n (name)}
			<div
				data-testid="swatch-{name}"
				class="flex h-16 flex-col justify-end p-1.5 font-mono text-[10px] leading-3 text-muted"
				style:background="var(--{name})"
			>
				<span class="text-text">{name}</span>
				<span>L{fix(layerLightness(n, settings.step, settings.base), 1)} C{fix(layerChroma(n, settings.step, settings.k, settings.base), 4)}</span>
			</div>
		{/each}
	</div>

	<div class="grid grid-cols-4 gap-0.5">
		<div class="flex h-14 flex-col justify-end bg-accent p-1.5 font-mono text-[10px] leading-3 text-on-accent">
			<span>accent</span><span>H{settings.hue}</span>
		</div>
		{#each statuses as [name, hue] (name)}
			<div
				class="flex h-14 flex-col justify-end p-1.5 font-mono text-[10px] leading-3"
				style:background="var(--{name})"
				style:color="var(--on-{name})"
			>
				<span>{name}</span><span>H{hue} C{fix(statusChroma(settings.hue, hue))}</span>
			</div>
		{/each}
	</div>

	<div class="grid grid-cols-8 gap-0.5">
		{#each CATEGORY_HUES as hue, i (hue)}
			<div
				class="flex h-12 flex-col justify-end p-1.5 font-mono text-[10px] leading-3 text-crust"
				style:background="var(--cat-{i + 1})"
			>
				<span>cat-{i + 1}</span><span>H{hue}</span>
			</div>
		{/each}
	</div>

	<div class="flex flex-wrap gap-1.5">
		{#each ['accent', 'danger', 'warning', 'success'] as tone (tone)}
			<Badge tone={tone as Tone}>{tone}</Badge>
		{/each}
		{#each CATEGORY_HUES as _, i (i)}
			<Badge tone={`cat-${i + 1}` as Tone}>cat-{i + 1}</Badge>
		{/each}
	</div>
</div>
