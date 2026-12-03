import {
	ACCENT_FIELDS,
	applyVars,
	DEFAULT_ACCENT_CHROMA,
	DEFAULT_KNOBS,
	KNOB_FIELDS,
	readKnobs,
	resolveTheme,
	type Accent,
	type Field,
	type Knobs,
	type Theme
} from './engine';
import { PRESETS } from './presets';

/** The id of the Custom option (knob sliders instead of a preset). */
export const CUSTOM_ID = 'custom';

/** What the user picked on this device. */
export interface ThemeChoice {
	id: string;
	custom?: Knobs;
	accent?: Accent;
}

/** Where the choice is kept. Defaults to localStorage; an app can pass its own. */
export interface ThemeStorage {
	load(): string | null;
	save(value: string | null): void;
}

export interface ThemeStoreOptions {
	/** Storage key, unique per app (e.g. `inst.theme`). The pre-paint script reads the same key. */
	key: string;
	presets?: readonly Theme[];
	storage?: ThemeStorage;
}

export interface ThemeStore {
	/** The picker's options: the presets, then Custom. */
	readonly options: readonly { id: string; label: string }[];
	readonly choice: ThemeChoice;
	/** The knobs in effect: Custom's when Custom is picked, otherwise the app's (plus the preset's). */
	readonly knobs: Knobs;
	/** Where the accent sliders start: the preset's accent, else the neutral hue. */
	startingAccent(): Accent;
	set(id: string): void;
	setCustom(patch: Partial<Knobs>): void;
	/** `undefined` follows the preset again; a partial accent merges onto the current one. */
	setAccent(accent: Partial<Accent> | undefined): void;
	reset(): void;
}

interface Saved {
	v: 1;
	id: string;
	custom?: Knobs;
	accent?: Accent;
	vars: Record<string, string>;
}

const clamp = (n: number, f: Field) => Math.min(f.max, Math.max(f.min, n));
const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);

function parseKnobs(raw: unknown, fallback: Knobs): Knobs {
	const d = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
	const pick = (key: keyof Knobs) => {
		const v = d[key];
		return isNum(v) ? clamp(v, KNOB_FIELDS[key]) : fallback[key];
	};
	return { hue: pick('hue'), step: pick('step'), k: pick('k'), base: pick('base') };
}

function parseAccent(raw: unknown): Accent | undefined {
	if (!raw || typeof raw !== 'object') return undefined;
	const { hue, chroma } = raw as Record<string, unknown>;
	if (!isNum(hue) || !isNum(chroma)) return undefined;
	return { hue: clamp(hue, ACCENT_FIELDS.hue), chroma: clamp(chroma, ACCENT_FIELDS.chroma) };
}

/** Reads a saved choice. Anything unknown, old or broken becomes Default. */
export function parseChoice(raw: string | null, presets: readonly Theme[], appKnobs: Knobs): ThemeChoice {
	let data: unknown;
	try {
		data = raw ? JSON.parse(raw) : null;
	} catch {
		return { id: 'default' };
	}
	if (!data || typeof data !== 'object') return { id: 'default' };
	const d = data as Record<string, unknown>;
	if (d.v !== 1 || typeof d.id !== 'string') return { id: 'default' };
	if (d.id !== CUSTOM_ID && !presets.some((p) => p.id === d.id)) return { id: 'default' };
	const choice: ThemeChoice = { id: d.id };
	if (d.id === CUSTOM_ID) choice.custom = parseKnobs(d.custom, appKnobs);
	const accent = parseAccent(d.accent);
	if (accent) choice.accent = accent;
	return choice;
}

/** The variable names in a saved value, whatever its shape (for clearing what the pre-paint script set). */
function savedNames(raw: string | null): string[] {
	try {
		const vars = raw ? JSON.parse(raw)?.vars : null;
		return vars && typeof vars === 'object' ? Object.keys(vars).filter((k) => k.startsWith('--')) : [];
	} catch {
		return [];
	}
}

function localStorageAt(key: string): ThemeStorage {
	return {
		load: () => localStorage.getItem(key),
		save: (v) => (v === null ? localStorage.removeItem(key) : localStorage.setItem(key, v))
	};
}

/** Storage failures (private mode, blocked site data) never break theming for the visit. */
function safe(storage: ThemeStorage): ThemeStorage {
	return {
		load: () => {
			try {
				return storage.load();
			} catch {
				return null;
			}
		},
		save: (v) => {
			try {
				storage.save(v);
			} catch {
				// Not remembered on this device; still applied for this visit.
			}
		}
	};
}

/**
 * A per-device theme picker's state. Create it once per app (e.g. in `src/lib/theme.svelte.ts`)
 * and hand it to `<ThemeSettings />`. Pair it with `themeScript(key)` in `app.html` so the saved
 * theme is applied before the page draws.
 */
export function createThemeStore(opts: ThemeStoreOptions): ThemeStore {
	const presets = opts.presets ?? PRESETS;
	const storage = safe(opts.storage ?? localStorageAt(opts.key));
	const browser = typeof document !== 'undefined';

	let appKnobs = $state<Knobs>({ ...DEFAULT_KNOBS });
	let choice = $state<ThemeChoice>({ id: 'default' });

	const preset = () => presets.find((p) => p.id === choice.id);
	const knobs = (): Knobs => choice.custom ?? { ...appKnobs, ...preset()?.knobs };
	const startingAccent = (): Accent =>
		preset()?.accent ?? { hue: knobs().hue, chroma: DEFAULT_ACCENT_CHROMA };

	function vars(): Record<string, string> {
		const base = choice.id === CUSTOM_ID ? { id: CUSTOM_ID, label: 'Custom', knobs: choice.custom } : preset();
		const out = base ? resolveTheme(base) : {};
		if (choice.accent) Object.assign(out, resolveTheme({ id: 'accent', label: 'Accent', accent: choice.accent }));
		return out;
	}

	function serialize(v: Record<string, string>): string | null {
		if (choice.id === 'default' && !choice.accent) return null;
		const saved: Saved = { v: 1, id: choice.id, vars: v };
		if (choice.custom) saved.custom = { ...choice.custom };
		if (choice.accent) saved.accent = { ...choice.accent };
		return JSON.stringify(saved);
	}

	function commit(previous?: string | null) {
		if (!browser) return;
		const v = vars();
		applyVars(v);
		const meta = document.querySelector('meta[name="theme-color"]');
		if (meta && document.body) meta.setAttribute('content', getComputedStyle(document.body).backgroundColor);
		const next = serialize(v);
		if (next !== previous) storage.save(next);
	}

	if (browser) {
		const raw = storage.load();
		// The pre-paint script applied whatever was saved, which may include names this version no longer sets.
		for (const name of savedNames(raw)) document.documentElement.style.removeProperty(name);
		applyVars({});
		appKnobs = readKnobs();
		choice = parseChoice(raw, presets, appKnobs);
		commit(raw);
	}

	return {
		options: [...presets.map(({ id, label }) => ({ id, label })), { id: CUSTOM_ID, label: 'Custom' }],
		get choice() {
			return choice;
		},
		get knobs() {
			return knobs();
		},
		startingAccent,
		set(id) {
			if (id !== CUSTOM_ID && !presets.some((p) => p.id === id)) return;
			const next: ThemeChoice = { id };
			if (id === CUSTOM_ID) next.custom = choice.custom ?? knobs();
			if (choice.accent) next.accent = choice.accent;
			choice = next;
			commit();
		},
		setCustom(patch) {
			choice = { ...choice, id: CUSTOM_ID, custom: parseKnobs({ ...knobs(), ...patch }, knobs()) };
			commit();
		},
		setAccent(accent) {
			const next: ThemeChoice = { ...choice };
			if (accent === undefined) delete next.accent;
			else next.accent = parseAccent({ ...(choice.accent ?? startingAccent()), ...accent });
			choice = next;
			commit();
		},
		reset() {
			choice = { id: 'default' };
			commit();
		}
	};
}
