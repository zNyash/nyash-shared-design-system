import { type Accent, type Knobs, type Theme } from './engine';
/** The id of the Custom option (knob sliders instead of a preset). */
export declare const CUSTOM_ID = "custom";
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
    readonly options: readonly {
        id: string;
        label: string;
    }[];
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
/** Reads a saved choice. Anything unknown, old or broken becomes Default. */
export declare function parseChoice(raw: string | null, presets: readonly Theme[], appKnobs: Knobs): ThemeChoice;
/**
 * A per-device theme picker's state. Create it once per app (e.g. in `src/lib/theme.svelte.ts`)
 * and hand it to `<ThemeSettings />`. Pair it with `themeScript(key)` in `app.html` so the saved
 * theme is applied before the page draws.
 */
export declare function createThemeStore(opts: ThemeStoreOptions): ThemeStore;
