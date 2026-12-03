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
export declare const DEFAULT_KNOBS: Knobs;
export declare const DEFAULT_ACCENT_CHROMA = 0.16;
export declare const KNOB_FIELDS: Record<keyof Knobs, Field>;
export declare const ACCENT_FIELDS: Record<keyof Accent, Field>;
/** Every variable a theme may set, so applying a theme can clear the last one's. */
export declare const THEME_VAR_NAMES: readonly string[];
/** A theme as CSS variables. Emits only what the theme sets. */
export declare function resolveTheme(theme: Theme): Record<string, string>;
/** Writes theme variables inline on `el`, first clearing any a previous theme set. */
export declare function applyVars(vars: Record<string, string>, el?: HTMLElement): void;
/** The knobs as CSS currently has them (the app's block, or whatever is applied). */
export declare function readKnobs(el?: HTMLElement): Knobs;
