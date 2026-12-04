<script lang="ts">
	import ListGroup from '../ListGroup.svelte';
	import ListRow from '../ListRow.svelte';
</script>

<div style="width: 240px">
	<ListGroup label="Today">
		<ListRow
			data-testid="link-row"
			href="/tx/1"
			icon="Mercado Livre"
			tone="cat-6"
			title="Mercado Livre Marketplace Eletrônicos Ltda"
			caption="Shopping · Credit · 1/10"
			amount="R$ 389,90"
		/>
		<ListRow
			data-testid="note-row"
			icon="99"
			tone="cat-3"
			title="Pra casa depois do trabalho e do mercado"
			titleNote="99"
			caption="Transport · Credit"
			amount="R$ 31,90"
		/>
		<ListRow data-testid="static-row" icon="Uber" tone="cat-3" title="Uber" amount="R$ 23,40" />
	</ListGroup>
</div>
