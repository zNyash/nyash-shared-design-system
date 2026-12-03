<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import { Dialog } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from '../utils';
	import Button from './Button.svelte';
	import Level from './internal/Level.svelte';

	type Props = {
		open?: boolean;
		title: string;
		children: Snippet;
		footer?: Snippet;
		onclose?: () => void;
		class?: string;
	};

	let { open = $bindable(false), title, children, footer, onclose, class: className }: Props = $props();
</script>

<Dialog.Root bind:open onOpenChange={(o) => !o && onclose?.()}>
	<Dialog.Portal>
		<Dialog.Overlay
			class="fixed inset-0 z-50 bg-[oklch(0%_0_0/0.6)] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
		/>
		<Dialog.Content
			class={cn(
				'fixed z-50 flex flex-col bg-layer-2 shadow-float outline-none',
				// phone: bottom sheet
				'inset-x-0 bottom-0 max-h-[90dvh] rounded-t-container',
				// desktop: centered dialog
				'md:inset-auto md:top-1/2 md:left-1/2 md:max-h-[85dvh] md:w-[440px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-container',
				// motion: drawer slides up on phones; desktop scales + fades in
				'data-[state=open]:animate-drawer-in data-[state=closed]:animate-drawer-out',
				'md:data-[state=open]:animate-modal-in md:data-[state=closed]:animate-modal-out',
				className
			)}
		>
			<Level level={3}>
				<div aria-hidden="true" class="mx-auto mt-2 h-1 w-8 shrink-0 bg-layer-4 md:hidden"></div>
				<div class="flex shrink-0 items-center justify-between gap-2 px-3 pt-3">
					<Dialog.Title class="truncate text-section-title">{title}</Dialog.Title>
					<Button variant="ghost" iconOnly icon={X} label="Close" onclick={() => (open = false)} />
				</div>
				<div class="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-(--card-padding)">
					{@render children()}
				</div>
				{#if footer}
					<div class="flex shrink-0 justify-end gap-2 px-3 pt-1 pb-3">{@render footer()}</div>
				{/if}
			</Level>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
