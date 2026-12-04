<script lang="ts">
	import type { Snippet } from 'svelte';
	import { setLevel, type Level } from '../../level';

	/** Sets the nesting level for its children only (e.g. overlay content = 3, layer-2). */
	let { level, children }: { level: Level; children: Snippet } = $props();
	// svelte-ignore state_referenced_locally
	setLevel(level);
</script>

{@render children()}
