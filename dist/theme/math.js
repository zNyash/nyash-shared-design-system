export const DEFAULT_THEME = { hue: 250, step: 5, k: 0.0011 };
export const LAYER_NAMES = [
    'crust',
    'surface',
    'layer-1',
    'layer-2',
    'layer-3',
    'layer-4',
    'layer-5'
];
export const STATUS_HUES = { danger: 25, warning: 85, success: 150 };
export const CATEGORY_HUES = [25, 70, 110, 155, 200, 245, 290, 335];
/** Lightness of layer n, in percent. */
export function layerLightness(n, step) {
    return 12 + step * n;
}
/** Chroma of layer n: lightness (as a number) times k. */
export function layerChroma(n, step, k) {
    return layerLightness(n, step) * k;
}
/** Shortest distance between two hues on the color wheel, 0…180. */
export function hueDistance(a, b) {
    const d = Math.abs((((a - b) % 360) + 360) % 360);
    return Math.min(d, 360 - d);
}
/** Status chroma, boosted toward 0.18 when the primary hue is within 30° of it. */
export function statusChroma(primaryHue, statusHue) {
    const d = hueDistance(primaryHue, statusHue);
    return 0.16 + 0.02 * Math.max(0, 1 - d / 30);
}
const fmt = (n) => Number(n.toFixed(3)).toString();
export function themeVars(s) {
    return {
        '--hue': String(s.hue),
        '--step': String(s.step),
        '--k': String(s.k),
        '--danger-c': fmt(statusChroma(s.hue, STATUS_HUES.danger)),
        '--warning-c': fmt(statusChroma(s.hue, STATUS_HUES.warning)),
        '--success-c': fmt(statusChroma(s.hue, STATUS_HUES.success))
    };
}
/** The `:root` block an app pastes into its CSS. */
export function themeCss(s) {
    const lines = Object.entries(themeVars(s)).map(([k, v]) => `  ${k}: ${v};`);
    return `:root {\n${lines.join('\n')}\n}`;
}
