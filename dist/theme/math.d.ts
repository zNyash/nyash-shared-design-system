/** The three per-app knobs. Every color in the system is derived from them. */
export interface ThemeSettings {
    hue: number;
    step: number;
    k: number;
}
export declare const DEFAULT_THEME: ThemeSettings;
export declare const LAYER_NAMES: readonly ["crust", "surface", "layer-1", "layer-2", "layer-3", "layer-4", "layer-5"];
export declare const STATUS_HUES: {
    readonly danger: 25;
    readonly warning: 85;
    readonly success: 150;
};
export declare const CATEGORY_HUES: readonly [25, 70, 110, 155, 200, 245, 290, 335];
/** Lightness of layer n, in percent. */
export declare function layerLightness(n: number, step: number): number;
/** Chroma of layer n: lightness (as a number) times k. */
export declare function layerChroma(n: number, step: number, k: number): number;
/** Shortest distance between two hues on the color wheel, 0…180. */
export declare function hueDistance(a: number, b: number): number;
/** Status chroma, boosted toward 0.18 when the primary hue is within 30° of it. */
export declare function statusChroma(primaryHue: number, statusHue: number): number;
export declare function themeVars(s: ThemeSettings): Record<string, string>;
/** The `:root` block an app pastes into its CSS. */
export declare function themeCss(s: ThemeSettings): string;
