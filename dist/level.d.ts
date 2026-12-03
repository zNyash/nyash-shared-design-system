/** 0 crust · 1 surface (page) · 2 layer-1 … 6 layer-5 */
export type Level = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export declare function clampLevel(n: number): Level;
/** The layer the current component sits on. Defaults to the page (surface). */
export declare function getLevel(): Level;
/** Declares the layer this component's children sit on. */
export declare function setLevel(level: Level): void;
/** Nesting rule: one layer (or `by` layers) above the current one. */
export declare function above(by?: number): Level;
export declare const LEVEL_BG: Record<Level, string>;
export declare const LEVEL_HOVER_BG: Record<Level, string>;
