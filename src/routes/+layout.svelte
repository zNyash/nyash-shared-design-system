<script lang="ts">
	import '../app.css';
	import { Toaster } from '#lib';

	const { children } = $props();
</script>

{@render children()}
<Toaster />
