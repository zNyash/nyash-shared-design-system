/** Parses a computed `oklch(L C H[ / A])` string into numbers (test helper). */
export declare function parseOklch(value: string): {
    l: number;
    c: number;
    h: number;
    a: number;
};
/** Computed value of `prop` for a throwaway element styled with `style`. */
export declare function computed(style: string, prop?: keyof CSSStyleDeclaration): string;
/** Moves keyboard focus onto `el` with real Tab presses (so :focus-visible applies). */
export declare function tabTo(el: Element, max?: number): Promise<void>;
