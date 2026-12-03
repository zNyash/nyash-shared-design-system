/**
 * Every token the design system reads, with its default as written in theme.css.
 * The theme editor, its CSS export and the tests all use this list. Keep it in step with theme.css
 * (a test checks the shape and text defaults).
 */
export type TokenGroup = 'knob' | 'color' | 'shape' | 'text';
export interface Token {
    name: `--${string}`;
    group: TokenGroup;
    label: string;
    default: string;
}
/** The text scale, biggest first. Each has a size, a line-height and a weight token. */
export declare const TEXT_STYLES: readonly ["page-title", "section-title", "card-title", "value", "value-sm", "body", "body-strong", "label", "caption", "overline"];
/** What components use for their text. Each defaults to a step of the scale. */
export declare const TEXT_ROLES: readonly ["button", "input", "option", "tab", "badge", "title", "subtitle"];
export declare const COLOR_TOKENS: readonly ["crust", "surface", "layer-1", "layer-2", "layer-3", "layer-4", "layer-5", "text", "text-muted", "accent", "on-accent"];
export declare const TOKENS: readonly Token[];
