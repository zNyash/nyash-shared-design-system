<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../utils';

	type Props = {
		label: string;
		hint?: string;
		error?: string;
		id?: string;
		class?: string;
		/** Render the control; give it the `id` so the label points at it. */
		children: Snippet<[{ id: string }]>;
	};

	const uid = $props.id();
	let { label, hint, error, id = uid, class: className, children }: Props = $props();
</script>

<div class={cn('flex flex-col gap-1', className)}>
	<label for={id} class="text-label text-muted">{label}</label>
	{@render children({ id })}
	{#if error}
		<p class="text-caption text-danger">{error}</p>
	{:else if hint}
		<p class="text-caption text-muted">{hint}</p>
	{/if}
</div>
