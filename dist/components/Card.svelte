<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { above, LEVEL_BG, setLevel } from '../level';
	import { cn } from '../utils';

	type Props = HTMLAttributes<HTMLDivElement> & {
		/** Opt-in ring for special cases (e.g. a selectable card). Off by default. */
		ring?: boolean;
		padded?: boolean;
		class?: string;
		children?: Snippet;
	};

	let { ring = false, padded = true, class: className, children, ...rest }: Props = $props();

	const level = above();
	setLevel(level);
</script>

<div
	class={cn(
		LEVEL_BG[level],
		'rounded-container',
		padded && 'p-(--card-padding)',
		ring && 'ring-1 ring-layer-5 hover:ring-accent',
		className
	)}
	{...rest}
>
	{@render children?.()}
</div>
