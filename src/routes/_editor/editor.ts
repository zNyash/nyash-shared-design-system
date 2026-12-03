import { COLOR_TOKENS, STATUS_HUES, statusChroma, TOKENS } from '#lib';

/** Token name → value, only for the tokens the user changed in the editor. */
export type Overrides = Record<string, string>;

const NAMES = new Set(TOKENS.map((t) => t.name as string));
const DEFAULTS = new Map(TOKENS.map((t) => [t.name as string, t.default]));
const STATUS_VARS = Object.keys(STATUS_HUES).map((s) => `--${s}-c`);

const fmt = (n: number) => Number(n.toFixed(3)).toString();

/** Status colors get a little more chroma when the hue sits near theirs, so a changed hue brings these along. */
function statusVars(o: Overrides): Record<string, string> {
	const hue = Number(o['--hue']);
	if (!('--hue' in o) || !Number.isFinite(hue)) return {};
	return Object.fromEntries(
		Object.entries(STATUS_HUES).map(([s, h]) => [`--${s}-c`, fmt(statusChroma(hue, h))])
	);
}

/** The changed tokens, in registry order, without any that equal their default. */
function changed(o: Overrides): [string, string][] {
	return TOKENS.filter((t) => t.name in o && o[t.name].trim() !== t.default).map((t) => [t.name, o[t.name].trim()]);
}

/** The `:root` block to paste into an app's CSS. */
export function exportCss(o: Overrides): string {
	const rows = [...changed(o), ...Object.entries(statusVars(o))];
	return `:root {\n${rows.map(([k, v]) => `  ${k}: ${v};\n`).join('')}}`;
}

/** The edit as a `Theme` object for the library's presets file. Only knobs and colors. */
export function exportTheme(o: Overrides, id: string, label: string): string {
	const rows = changed(o);
	const knobs = rows
		.filter(([name]) => TOKENS.find((t) => t.name === name)?.group === 'knob')
		.map(([name, v]) => `${name.slice(2)}: ${Number(v)}`);
	const colors = rows
		.filter(([name]) => (COLOR_TOKENS as readonly string[]).includes(name.slice(2)))
		.map(([name, v]) => {
			const key = name.slice(2);
			return `\t\t${/^[a-z]+$/.test(key) ? key : `'${key}'`}: '${v}'`;
		});
	const lines = [`\tid: '${id}',`, `\tlabel: '${label}',`];
	if (knobs.length) lines.push(`\tknobs: { ${knobs.join(', ')} },`);
	if (colors.length) lines.push(`\tcolors: {\n${colors.join(',\n')}\n\t},`);
	return `{\n${lines.join('\n')}\n}`;
}

/** Reads a pasted block back. Anything that isn't a known token is ignored. */
export function importCss(text: string): Overrides {
	const out: Overrides = {};
	for (const m of text.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;{}]+);/gi)) {
		const [, name, value] = m;
		if (NAMES.has(name)) out[name] = value.trim();
	}
	return out;
}

/** Writes the overrides inline on `el`, first clearing every token (and status chroma). */
export function applyOverrides(o: Overrides, el: HTMLElement = document.documentElement): void {
	for (const name of [...NAMES, ...STATUS_VARS]) el.style.removeProperty(name);
	for (const [name, value] of Object.entries({ ...o, ...statusVars(o) })) {
		if (value.trim()) el.style.setProperty(name, value.trim());
	}
}

/** The default value of a token as written in theme.css. */
export const tokenDefault = (name: string) => DEFAULTS.get(name) ?? '';
