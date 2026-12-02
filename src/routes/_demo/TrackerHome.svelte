<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import TriangleAlert from '@lucide/svelte/icons/triangle-alert';
	import { Banner, Button, Card, cn, Input, ListGroup, ListRow, StatTile, type Tone } from '#lib';
	

	let { compact = false }: { compact?: boolean } = $props();

	const CAT: Record<string, Tone> = {
		Food: 'cat-1',
		Groceries: 'cat-2',
		Transport: 'cat-3',
		Health: 'cat-4',
		Bills: 'cat-5',
		Shopping: 'cat-6',
		Fun: 'cat-7',
		Other: 'cat-8'
	};

	const days: [string, [string, string, string, string][]][] = [
		['Today', [['iFood', 'Food', 'Credit', 'R$ 48,90'], ['Uber', 'Transport', 'Debit', 'R$ 23,40']]],
		[
			'Yesterday',
			[
				['Mercado Livre', 'Shopping', 'Credit · 1/10', 'R$ 389,90'],
				['Farmácia', 'Health', 'Debit', 'R$ 45,00']
			]
		],
		['Mon 30 Nov', [['Steam', 'Fun', 'Credit', 'R$ 89,90'], ['Notebook', 'Shopping', 'Credit · 4/10', 'R$ 389,90']]]
	];

	let query = $state('');
</script>

<div class="flex flex-col gap-4">
	<div class={cn('grid grid-cols-2 gap-2', !compact && 'md:grid-cols-[1.4fr_1fr_1fr]')}>
		<StatTile
			class={cn('col-span-2', !compact && 'md:col-span-1')}
			label="This statement · closes 10 Dec"
			value="R$ 1.240,50"
			size="lg"
			progress={0.62}
			caption="of R$ 2.000,00 limit · 8 days left"
		/>
		<StatTile label="Debit this month" value="R$ 312,40" />
		<StatTile label="Installments owed" value="R$ 8.930,00" />
	</div>

	<Banner icon={TriangleAlert}>Nubank statement closes in <b>3 days</b>.</Banner>

	<Card class="flex flex-col gap-2">
		<div class="flex items-center justify-between gap-2">
			<h2 class="text-card-title">Recent</h2>
			<span class="text-caption text-muted">all cards</span>
		</div>
		<Input icon={Search} placeholder="Search purchases" bind:value={query} />
		<div class="flex gap-1.5">
			<Button>Credit</Button><Button>Debit</Button><Button variant="ghost">Clear</Button>
		</div>
		{#each days as [day, rows] (day)}
			<ListGroup label={day} class="mt-1">
				{#each rows.filter(([w]) => w.toLowerCase().includes(query.toLowerCase())) as [where, cat, how, amount] (where + amount)}
					<ListRow
						href="#{where}"
						icon={where}
						tone={CAT[cat]}
						title={where}
						caption="{cat} · {how}"
						{amount}
					/>
				{/each}
			</ListGroup>
		{/each}
	</Card>
</div>
