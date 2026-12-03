import { STATUS_HUES, statusChroma } from './math';
import { COLOR_TOKENS } from './tokens';

/** The knobs that generate the neutral colors (layers, text). */
export interface Knobs {
	hue: number;
	step: number;
	k: number;
	base: number;
}

/** The primary color: hue and strength (OKLCH chroma). */
export interface Accent {
	hue: number;
	chroma: number;
}

export type ColorToken = (typeof COLOR_TOKENS)[number];

/**
 * A theme. Knobs and an accent generate colors; `colors` sets exact values on top (that's how a
 * theme the formula can't produce, like Gruvbox, is made). Leave anything out to keep the app's own.
 */
export interface Theme {
	id: string;
	label: string;
	knobs?: Partial<Knobs>;
	accent?: Accent;
	colors?: Partial<Record<ColorToken, string>>;
}

/** A slider's label and range. */
export interface Field {
	label: string;
	min: number;
	max: number;
	step: number;
}

export const DEFAULT_KNOBS: Knobs = { hue: 250, step: 5, k: 0.0011, base: 12 };
export const DEFAULT_ACCENT_CHROMA = 0.16;

export const KNOB_FIELDS: Record<keyof Knobs, Field> = {
	hue: { label: 'Hue', min: 0, max: 360, step: 1 },
	step: { label: 'Step', min: 2, max: 9, step: 0.5 },
	k: { label: 'Tint', min: 0, max: 0.003, step: 0.0001 },
	base: { label: 'Base', min: 8, max: 35, step: 1 }
};

export const ACCENT_FIELDS: Record<keyof Accent, Field> = {
	hue: { label: 'Hue', min: 0, max: 360, step: 1 },
	chroma: { label: 'Strength', min: 0, max: 0.25, step: 0.01 }
};

const STATUS_VARS = Object.keys(STATUS_HUES).map((s) => `--${s}-c`);

/** Every variable a theme may set, so applying a theme can clear the last one's. */
export const THEME_VAR_NAMES: readonly string[] = [
	...Object.keys(DEFAULT_KNOBS).map((k) => `--${k}`),
	...COLOR_TOKENS.map((c) => `--${c}`),
	...STATUS_VARS
];

const fmt = (n: number) => Number(n.toFixed(3)).toString();

/** A theme as CSS variables. Emits only what the theme sets. */
export function resolveTheme(theme: Theme): Record<string, string> {
	const vars: Record<string, string> = {};
	for (const [key, value] of Object.entries(theme.knobs ?? {})) {
		if (value !== undefined) vars[`--${key}`] = String(value);
	}
	if (theme.accent) {
		const { hue, chroma } = theme.accent;
		vars['--accent'] = `oklch(75% ${chroma} ${hue})`;
		vars['--on-accent'] = `oklch(16% 0.06 ${hue})`;
	}
	for (const [token, value] of Object.entries(theme.colors ?? {})) {
		if (value) vars[`--${token}`] = value;
	}
	const hue = theme.accent?.hue ?? theme.knobs?.hue;
	if (hue !== undefined) {
		for (const [status, statusHue] of Object.entries(STATUS_HUES)) {
			vars[`--${status}-c`] = fmt(statusChroma(hue, statusHue));
		}
	}
	return vars;
}

/** Writes theme variables inline on `el`, first clearing any a previous theme set. */
export function applyVars(vars: Record<string, string>, el: HTMLElement = document.documentElement): void {
	for (const name of THEME_VAR_NAMES) el.style.removeProperty(name);
	for (const [name, value] of Object.entries(vars)) el.style.setProperty(name, value);
}

/** The knobs as CSS currently has them (the app's block, or whatever is applied). */
export function readKnobs(el: HTMLElement = document.documentElement): Knobs {
	const style = getComputedStyle(el);
	const read = (key: keyof Knobs) => {
		const n = parseFloat(style.getPropertyValue(`--${key}`));
		return Number.isFinite(n) ? n : DEFAULT_KNOBS[key];
	};
	return { hue: read('hue'), step: read('step'), k: read('k'), base: read('base') };
}
