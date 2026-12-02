<script lang="ts">
	import { Popover } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from '../utils';
	import Level from './internal/Level.svelte';

	type Props = {
		open?: boolean;
		/** Render the trigger and spread `props` on it. */
		trigger: Snippet<[Record<string, unknown>]>;
		children: Snippet;
		align?: 'start' | 'center' | 'end';
		class?: string;
	};

	let { open = $bindable(false), trigger, children, align = 'start', class: className }: Props = $props();
</script>

<Popover.Root bind:open>
	<Popover.Trigger>
		{#snippet child({ props })}{@render trigger(props)}{/snippet}
	</Popover.Trigger>
	<Popover.Portal>
		<Popover.Content
			sideOffset={4}
			{align}
			class={cn('z-50 rounded-container bg-layer-2 p-2 shadow-float outline-none', className)}
		>
			<Level level={3}>{@render children()}</Level>
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>
