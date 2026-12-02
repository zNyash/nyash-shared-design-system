<script lang="ts">
	import { BarList, Card, ChartToggle, ColumnChart, Donut, formatCents, type Tone } from '#lib';

	const byCategory: { label: string; value: number; tone: Tone }[] = [
		{ label: 'Food', value: 612.4, tone: 'cat-1' },
		{ label: 'Shopping', value: 389.9, tone: 'cat-6' },
		{ label: 'Transport', value: 214.3, tone: 'cat-3' },
		{ label: 'Bills', value: 180, tone: 'cat-5' },
		{ label: 'Fun', value: 89.9, tone: 'cat-7' }
	];
	const brl = (v: number) => formatCents(Math.round(v * 100), 'pt-BR', 'BRL');
	const total = byCategory.reduce((a, b) => a + b.value, 0);
</script>

<div class="grid gap-3 lg:grid-cols-2">
	<Card class="flex flex-col gap-3">
		<h2 class="text-card-title">By category <span class="text-caption font-normal text-muted">this statement</span></h2>
		<ChartToggle>
			{#snippet children(mode)}
				{#if mode === 'bars'}
					<BarList items={byCategory} format={brl} />
				{:else}
					<div class="flex items-center gap-4">
						<Donut items={byCategory}>
							{#snippet center()}<span class="text-value-sm">{brl(total)}</span>{/snippet}
						</Donut>
						<BarList items={byCategory} format={brl} class="flex-1" />
					</div>
				{/if}
			{/snippet}
		</ChartToggle>
	</Card>
	<Card class="flex flex-col gap-3">
		<h2 class="text-card-title">Installments ahead <span class="text-caption font-normal text-muted">next 6 statements</span></h2>
		<ColumnChart
			format={brl}
			items={[
				{ label: 'Jan', value: 1240 },
				{ label: 'Feb', value: 1110 },
				{ label: 'Mar', value: 1020 },
				{ label: 'Apr', value: 830 },
				{ label: 'May', value: 640 },
				{ label: 'Jun', value: 380 }
			]}
		/>
	</Card>
</div>
