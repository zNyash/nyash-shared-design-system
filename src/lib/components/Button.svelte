<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { above, LEVEL_BG, LEVEL_HOVER_BG } from '../level';
	import { TONE_TINT, type Tone } from '../tone';
	import { cn } from '../utils';

	type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'soft';
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	type Icon = Component<any>;

	type Props = Omit<HTMLButtonAttributes & HTMLAnchorAttributes, 'class' | 'children'> & {
		variant?: Variant;
		/** Color for the `soft` variant. */
		tone?: Tone;
		icon?: Icon;
		iconRight?: Icon;
		/** Accessible name; required for icon-only buttons. */
		label?: string;
		iconOnly?: boolean;
		href?: string;
		disabled?: boolean;
		class?: string;
		children?: Snippet;
	};

	let {
		variant = 'secondary',
		tone = 'accent',
		icon: IconLeft,
		iconRight: IconRight,
		label,
		iconOnly = false,
		href,
		disabled = false,
		class: className,
		children,
		...rest
	}: Props = $props();

	// The nesting rule: computed once, from where the button sits.
	const own = above();
	const hover = above(2);

	const variants: Record<Variant, string> = $derived({
		primary: 'bg-accent text-on-accent font-semibold hover:brightness-85',
		danger: 'bg-danger text-on-danger font-semibold hover:brightness-85',
		secondary: cn(LEVEL_BG[own], LEVEL_HOVER_BG[hover], 'text-text'),
		ghost: cn('bg-transparent text-muted hover:text-text', LEVEL_HOVER_BG[own]),
		soft: cn(TONE_TINT[tone], 'hover:brightness-125')
	});

	const classes = $derived(
		cn(
			'inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-control text-button outline-none transition-[background-color,filter] duration-100 focus-ring hit-area',
			iconOnly ? 'size-(--control-height)' : 'min-h-(--control-height) px-(--control-px) py-(--control-py)',
			variants[variant],
			disabled && 'pointer-events-none opacity-50',
			className
		)
	);
</script>

{#snippet content()}
	{#if IconLeft}<IconLeft size={16} aria-hidden="true" />{/if}
	{#if !iconOnly}{@render children?.()}{/if}
	{#if IconRight && !iconOnly}<IconRight size={16} aria-hidden="true" />{/if}
{/snippet}

{#if href}
	<a
		{href}
		class={classes}
		aria-label={label}
		aria-disabled={disabled || undefined}
		tabindex={disabled ? -1 : undefined}
		{...rest}
	>
		{@render content()}
	</a>
{:else}
	<button type="button" class={classes} aria-label={label} {disabled} {...rest}>
		{@render content()}
	</button>
{/if}
