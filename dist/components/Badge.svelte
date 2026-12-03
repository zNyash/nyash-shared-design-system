<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { TONE_TINT, type Tone } from '../tone';
	import { cn } from '../utils';

	type Props = HTMLAttributes<HTMLSpanElement> & { tone?: Tone; class?: string; children: Snippet };

	let { tone = 'accent', class: className, children, ...rest }: Props = $props();
</script>

<span
	class={cn(
		'inline-flex h-[18px] shrink-0 items-center rounded-none px-1.5 text-[11px] leading-[14px] font-semibold whitespace-nowrap',
		TONE_TINT[tone],
		className
	)}
	{...rest}
>
	{@render children()}
</span>
