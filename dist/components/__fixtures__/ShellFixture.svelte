<script lang="ts">
	import ChartColumn from '@lucide/svelte/icons/chart-column';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import House from '@lucide/svelte/icons/house';
	import Settings from '@lucide/svelte/icons/settings';
	import AppShell from '../AppShell.svelte';

	let { analyticsLabel = 'Analytics' }: { analyticsLabel?: string } = $props();
	let created = $state(0);
</script>

<AppShell
	brand="Installments"
	current="/home"
	onNew={() => created++}
	nav={[
		{ href: '/home', label: 'Home', icon: House },
		{ href: '/analytics', label: analyticsLabel, icon: ChartColumn },
		{ href: '/cards', label: 'Cards', icon: CreditCard, group: 'secondary' },
		{ href: '/settings', label: 'Settings', icon: Settings, group: 'secondary' }
	]}
>
	<output data-testid="created">{created}</output>
</AppShell>
