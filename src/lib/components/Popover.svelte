<script lang="ts">
	import { LinkPreview, Popover } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from '../utils';
	import Level from './internal/Level.svelte';

	type Props = {
		open?: boolean;
		/** `click` toggles on click (fades); `hover` opens on hover/focus (rises into place). */
		mode?: 'click' | 'hover';
		/** Render the trigger and spread `props` on it. */
		trigger: Snippet<[Record<string, unknown>]>;
		children: Snippet;
		align?: 'start' | 'center' | 'end';
		class?: string;
	};

	let {
		open = $bindable(false),
		mode = 'click',
		trigger,
		children,
		align = 'start',
		class: className
	}: Props = $props();

	const base = 'z-50 rounded-container bg-layer-2 p-2 shadow-float outline-none';
</script>

{#if mode === 'hover'}
	<LinkPreview.Root bind:open openDelay={0} closeDelay={120}>
		<LinkPreview.Trigger>
			{#snippet child({ props })}{@render trigger(props)}{/snippet}
		</LinkPreview.Trigger>
		<LinkPreview.Portal>
			<LinkPreview.Content
				sideOffset={4}
				{align}
				class={cn(base, 'pop-from-side origin-(--bits-link-preview-content-transform-origin) data-[state=open]:animate-pop-in data-[state=closed]:animate-pop-out', className)}
			>
				<Level level={3}>{@render children()}</Level>
			</LinkPreview.Content>
		</LinkPreview.Portal>
	</LinkPreview.Root>
{:else}
	<Popover.Root bind:open>
		<Popover.Trigger>
			{#snippet child({ props })}{@render trigger(props)}{/snippet}
		</Popover.Trigger>
		<Popover.Portal>
			<Popover.Content
				sideOffset={4}
				{align}
				class={cn(base, 'pop-from-side origin-(--bits-popover-content-transform-origin) data-[state=open]:animate-pop-in data-[state=closed]:animate-pop-out', className)}
			>
				<Level level={3}>{@render children()}</Level>
			</Popover.Content>
		</Popover.Portal>
	</Popover.Root>
{/if}
