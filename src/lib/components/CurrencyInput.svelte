<script lang="ts">
	import { tick } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { digitsToCents, formatCents, popDigit, pushDigit } from '../currency/atm';
	import { above, LEVEL_BG } from '../level';
	import { cn } from '../utils';

	type Props = Omit<HTMLInputAttributes, 'class' | 'value' | 'type'> & {
		/** Value in cents (R$ 1.240,50 → 124050). */
		value?: number;
		/** e.g. 'pt-BR' */
		locale: string;
		/** e.g. 'BRL' */
		currency: string;
		/** Accessible name when no Field label points at it. */
		label?: string;
		invalid?: boolean;
		class?: string;
	};

	let {
		value = $bindable(0),
		locale,
		currency,
		label,
		invalid = false,
		class: className,
		...rest
	}: Props = $props();

	const own = above();
	const display = $derived(formatCents(value, locale, currency));

	function caretToEnd(el: HTMLInputElement) {
		const end = el.value.length;
		el.setSelectionRange(end, end);
	}

	// Handles desktop keys, Android virtual keyboards (which send keydown "Unidentified")
	// and paste through one path: beforeinput.
	async function onbeforeinput(e: InputEvent & { currentTarget: HTMLInputElement }) {
		e.preventDefault();
		const el = e.currentTarget;
		switch (e.inputType) {
			case 'insertText':
			case 'insertReplacementText':
				for (const ch of e.data ?? '') if (ch >= '0' && ch <= '9') value = pushDigit(value, Number(ch));
				break;
			case 'insertFromPaste':
			case 'insertFromDrop':
				value = digitsToCents(e.data ?? e.dataTransfer?.getData('text/plain') ?? '');
				break;
			case 'deleteContentBackward':
			case 'deleteContentForward':
			case 'deleteWordBackward':
			case 'deleteWordForward':
				value = popDigit(value);
				break;
			case 'deleteByCut':
			case 'deleteContent':
				value = 0;
				break;
		}
		await tick();
		el.value = display;
		caretToEnd(el);
	}
</script>

<input
	type="text"
	inputmode="numeric"
	autocomplete="off"
	aria-label={label}
	aria-invalid={invalid || undefined}
	value={display}
	{onbeforeinput}
	onfocus={(e) => caretToEnd(e.currentTarget)}
	onclick={(e) => caretToEnd(e.currentTarget)}
	class={cn(
		'h-(--control-height) w-full min-w-0 rounded-control px-(--control-px) text-right text-input text-text outline-none',
		LEVEL_BG[own],
		invalid ? 'ring-1 ring-danger' : 'hover:ring-1 hover:ring-accent focus:ring-1 focus:ring-accent',
		className
	)}
	{...rest}
/>
