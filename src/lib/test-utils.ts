/** Parses a computed `oklch(L C H[ / A])` string into numbers (test helper). */
export function parseOklch(value: string): { l: number; c: number; h: number; a: number } {
	const m = value.match(/oklch\(([\d.]+)%?\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)/);
	if (!m) throw new Error(`not an oklch color: ${value}`);
	const l = Number(m[1]);
	return { l: l > 1 ? l / 100 : l, c: Number(m[2]), h: Number(m[3]), a: m[4] ? Number(m[4]) : 1 };
}

/** Computed value of `prop` for a throwaway element styled with `style`. */
export function computed(style: string, prop: keyof CSSStyleDeclaration = 'backgroundColor'): string {
	const el = document.createElement('div');
	el.setAttribute('style', style);
	document.body.append(el);
	const v = String(getComputedStyle(el)[prop]);
	el.remove();
	return v;
}

/** Moves keyboard focus onto `el` with real Tab presses (so :focus-visible applies). */
export async function tabTo(el: Element, max = 5): Promise<void> {
	const { userEvent } = await import('vitest/browser');
	for (let i = 0; i < max && document.activeElement !== el; i++) await userEvent.keyboard('{Tab}');
}
