<script lang="ts">
	import ChartColumn from '@lucide/svelte/icons/chart-column';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import Ellipsis from '@lucide/svelte/icons/ellipsis';
	import House from '@lucide/svelte/icons/house';
	import Settings from '@lucide/svelte/icons/settings';
	import Trash from '@lucide/svelte/icons/trash-2';
	import { page } from '$app/state';
	import { applyVars, AppShell, Button, Card, DEFAULT_KNOBS, Menu, PageHeader, resolveTheme, Select, type Knobs } from '#lib';
	import Analytics from '../_demo/Analytics.svelte';
	import NewEntry from '../_demo/NewEntry.svelte';
	import TrackerHome from '../_demo/TrackerHome.svelte';

	// The playground drives this page (inside an iframe) through ?hue=&step=&k= and postMessage.
	const applyTheme = (knobs: Knobs) => applyVars(resolveTheme({ id: 'demo', label: 'Demo', knobs }));
	function fromUrl(): Knobs {
		const q = page.url.searchParams;
		const n = (k: keyof Knobs) => (q.has(k) ? Number(q.get(k)) : DEFAULT_KNOBS[k]);
		return { hue: n('hue'), step: n('step'), k: n('k'), base: n('base') };
	}

	$effect(() => {
		applyTheme(fromUrl());
		const onMessage = (e: MessageEvent) => {
			if (e.origin === location.origin && e.data?.type === 'nsds-theme') applyTheme(e.data.settings);
		};
		addEventListener('message', onMessage);
		return () => removeEventListener('message', onMessage);
	});

	const current = $derived(page.url.searchParams.get('page') === 'analytics' ? 'analytics' : 'home');
	const keep = $derived(page.url.search.replace(/[?&]page=\w+/, '').replace(/^&/, '?'));
	const href = (p: string) => `/demo${keep ? keep + '&' : '?'}page=${p}`;

	let newOpen = $state(false);
	let card = $state('nubank');
</script>

<svelte:head><title>Installments · demo</title></svelte:head>

<AppShell
	brand="Installments"
	current={href(current)}
	onNew={() => (newOpen = true)}
	nav={[
		{ href: href('home'), label: 'Home', icon: House },
		{ href: href('analytics'), label: 'Analytics', icon: ChartColumn },
		{ href: '#cards', label: 'Cards', icon: CreditCard, group: 'secondary' },
		{ href: '#settings', label: 'Settings', icon: Settings, group: 'secondary' }
	]}
>
	{#snippet sidebarFooter()}
		<Card padded={false} class="p-2 text-caption"><span class="text-muted">Nubank closes in</span><br /><b class="text-body-strong">8 days</b></Card>
	{/snippet}

	<div class="flex flex-col gap-4">
		<PageHeader title={current === 'home' ? 'Home' : 'Analytics'}>
			{#snippet actions()}
				<div class="w-28">
					<Select label="Card" items={[{ value: 'nubank', label: 'Nubank' }, { value: 'inter', label: 'Inter' }]} bind:value={card} />
				</div>
				<Menu items={[{ label: 'Delete statement', icon: Trash, tone: 'danger', onSelect: () => {} }]}>
					{#snippet trigger(props)}<Button {...props} variant="ghost" iconOnly icon={Ellipsis} label="More" />{/snippet}
				</Menu>
			{/snippet}
		</PageHeader>
		{#if current === 'home'}<TrackerHome />{:else}<Analytics />{/if}
	</div>
</AppShell>

<NewEntry bind:open={newOpen} />
