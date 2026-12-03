<script lang="ts">
	import { fade } from 'svelte/transition';
	import { above, LEVEL_BG } from '../level';
	import { cn } from '../utils';

	type Props = {
		/** Free text: whatever is typed is the value. */
		value?: string;
		suggestions: string[];
		/** Accessible name. */
		label: string;
		placeholder?: string;
		max?: number;
		id?: string;
		class?: string;
	};

	let {
		value = $bindable(''),
		suggestions,
		label,
		placeholder,
		max = 8,
		id,
		class: className
	}: Props = $props();

	const uid = $props.id();
	const listId = `${uid}-list`;
	const own = above();

	let open = $state(false);
	let active = $state(-1);

	const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

	/** Prefix matches first, then substring matches; accent- and case-insensitive. */
	const matches = $derived.by(() => {
		const q = norm(value.trim());
		if (!q) return [];
		const starts: string[] = [];
		const contains: string[] = [];
		for (const s of suggestions) {
			const n = norm(s);
			if (n.startsWith(q)) starts.push(s);
			else if (n.includes(q)) contains.push(s);
		}
		return [...starts, ...contains].slice(0, max);
	});

	const showing = $derived(open && matches.length > 0);

	function choose(s: string) {
		value = s;
		open = false;
		active = -1;
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			open = true;
			active = Math.min(matches.length - 1, active + 1);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			active = Math.max(-1, active - 1);
		} else if (e.key === 'Enter' && showing && active >= 0) {
			e.preventDefault();
			choose(matches[active]);
		} else if (e.key === 'Escape' && showing) {
			e.preventDefault();
			open = false;
		}
	}
</script>

<div class={cn('relative w-full', className)}>
	<input
		{id}
		type="text"
		role="combobox"
		autocomplete="off"
		aria-label={label}
		aria-expanded={showing}
		aria-controls={listId}
		aria-autocomplete="list"
		aria-activedescendant={showing && active >= 0 ? `${listId}-${active}` : undefined}
		{placeholder}
		bind:value
		oninput={() => {
			open = true;
			active = -1;
		}}
		onblur={() => (open = false)}
		{onkeydown}
		class={cn(
			'h-(--control-height) w-full min-w-0 rounded-control px-(--control-px) text-input text-text outline-none placeholder:text-muted hover:ring-1 hover:ring-accent focus:ring-1 focus:ring-accent',
			LEVEL_BG[own]
		)}
	/>
	{#if showing}
		<ul
			out:fade={{ duration: 150 }}
			id={listId}
			data-side="bottom"
			role="listbox"
			aria-label={label}
			class="pop-from-side absolute top-full z-50 mt-1 w-full origin-top animate-pop-in rounded-container bg-layer-2 p-1 shadow-float"
		>
			{#each matches as s, i (s)}
				<!-- Keyboard is handled on the input (aria-activedescendant); options are click targets. -->
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<li
					id="{listId}-{i}"
					role="option"
					aria-selected={i === active}
					onmousedown={(e) => e.preventDefault()}
					onclick={() => choose(s)}
					class={cn(
						'flex h-(--control-height) cursor-pointer items-center truncate rounded-control px-(--row-px) text-option text-text hover:bg-layer-3',
						i === active && 'bg-layer-3'
					)}
				>
					{s}
				</li>
			{/each}
		</ul>
	{/if}
</div>
