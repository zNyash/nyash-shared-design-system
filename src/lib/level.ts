import { getContext, setContext } from 'svelte';

/** 0 crust · 1 surface (page) · 2 layer-1 … 6 layer-5 */
export type Level = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const KEY = Symbol('nsds-level');

export function clampLevel(n: number): Level {
	return Math.max(0, Math.min(6, Math.round(n))) as Level;
}

/** The layer the current component sits on. Defaults to the page (surface). */
export function getLevel(): Level {
	return getContext<Level | undefined>(KEY) ?? 1;
}

/** Declares the layer this component's children sit on. */
export function setLevel(level: Level): void {
	setContext(KEY, level);
}

/** Nesting rule: one layer (or `by` layers) above the current one. */
export function above(by = 1): Level {
	return clampLevel(getLevel() + by);
}

// Literal class strings so Tailwind can find them.
export const LEVEL_BG: Record<Level, string> = {
	0: 'bg-crust',
	1: 'bg-surface',
	2: 'bg-layer-1',
	3: 'bg-layer-2',
	4: 'bg-layer-3',
	5: 'bg-layer-4',
	6: 'bg-layer-5'
};

export const LEVEL_HOVER_BG: Record<Level, string> = {
	0: 'hover:bg-crust',
	1: 'hover:bg-surface',
	2: 'hover:bg-layer-1',
	3: 'hover:bg-layer-2',
	4: 'hover:bg-layer-3',
	5: 'hover:bg-layer-4',
	6: 'hover:bg-layer-5'
};
