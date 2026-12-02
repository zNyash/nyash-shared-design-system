<script lang="ts">
	import Badge from '../Badge.svelte';
	import Card from '../Card.svelte';
	import ProgressBar from '../ProgressBar.svelte';
	import StatTile from '../StatTile.svelte';

	let { progress = 0.5 }: { progress?: number } = $props();
</script>

<Badge tone="cat-3" data-testid="badge">Transport</Badge>
<ProgressBar value={progress} label="Limit used" />
<StatTile label="This statement" value="R$ 1.240,50" size="lg" data-testid="tile-lg" />
<Card>
	<StatTile label="Debit" value="R$ 312,40" data-testid="tile-nested" />
</Card>
