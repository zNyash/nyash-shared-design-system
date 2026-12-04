/**
 * Every token the design system reads, with its default as written in theme.css.
 * The theme editor, its CSS export and the tests all use this list. Keep it in step with theme.css
 * (a test checks the shape and text defaults).
 */
/** The text scale, biggest first. Each has a size, a line-height and a weight token. */
export const TEXT_STYLES = [
    'page-title',
    'section-title',
    'card-title',
    'value',
    'value-sm',
    'body',
    'body-strong',
    'label',
    'caption',
    'overline'
];
/** What components use for their text. Each defaults to a step of the scale. */
export const TEXT_ROLES = ['button', 'input', 'option', 'tab', 'badge', 'title', 'subtitle'];
export const COLOR_TOKENS = [
    'crust',
    'surface',
    'layer-1',
    'layer-2',
    'layer-3',
    'layer-4',
    'layer-5',
    'text',
    'text-muted',
    'accent',
    'on-accent'
];
const SCALE = {
    'page-title': [24, 32, 600],
    'section-title': [16, 22, 600],
    'card-title': [14, 20, 600],
    value: [28, 34, 700],
    'value-sm': [15, 20, 600],
    body: [13, 18, 400],
    'body-strong': [13, 18, 500],
    label: [12, 16, 500],
    caption: [11, 14, 400],
    overline: [11, 14, 600]
};
/** Which scale step each role follows by default (badge has its own literal values). */
const ROLE_STYLE = {
    button: 'body-strong',
    input: 'body',
    option: 'body',
    tab: 'body-strong',
    badge: [11, 14, 600],
    title: 'body',
    subtitle: 'caption'
};
const layer = (n) => `oklch(calc((var(--base) + var(--step) * ${n}) / 100) calc((var(--base) + var(--step) * ${n}) * var(--k)) var(--hue))`;
const label = (name) => name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');
function textTokens(name, values) {
    const [size, lh, weight] = typeof values === 'string'
        ? [`var(--text-${values}-size)`, `var(--text-${values}-line-height)`, `var(--text-${values}-weight)`]
        : [`${values[0]}px`, `${values[1]}px`, String(values[2])];
    return [
        { name: `--text-${name}-size`, group: 'text', label: `${label(name)} size`, default: size },
        { name: `--text-${name}-line-height`, group: 'text', label: `${label(name)} line height`, default: lh },
        { name: `--text-${name}-weight`, group: 'text', label: `${label(name)} weight`, default: weight }
    ];
}
export const TOKENS = [
    { name: '--hue', group: 'knob', label: 'Hue', default: '250' },
    { name: '--step', group: 'knob', label: 'Step', default: '5' },
    { name: '--k', group: 'knob', label: 'Tint', default: '0.0011' },
    { name: '--base', group: 'knob', label: 'Base', default: '12' },
    ...['crust', 'surface', 'layer-1', 'layer-2', 'layer-3', 'layer-4', 'layer-5'].map((name, n) => ({ name: `--${name}`, group: 'color', label: label(name), default: layer(n) })),
    { name: '--text', group: 'color', label: 'Text', default: 'oklch(92% 0.02 var(--hue))' },
    { name: '--text-muted', group: 'color', label: 'Text muted', default: 'oklch(70% 0.03 var(--hue))' },
    { name: '--accent', group: 'color', label: 'Accent', default: 'oklch(75% 0.16 var(--hue))' },
    { name: '--on-accent', group: 'color', label: 'On accent', default: 'oklch(16% 0.06 var(--hue))' },
    { name: '--small-radius', group: 'shape', label: 'Small radius', default: '0px' },
    { name: '--control-radius', group: 'shape', label: 'Control radius', default: '2px' },
    { name: '--container-radius', group: 'shape', label: 'Container radius', default: '4px' },
    { name: '--control-height', group: 'shape', label: 'Control height', default: '28px' },
    { name: '--control-py', group: 'shape', label: 'Control padding Y', default: '5px' },
    { name: '--control-px', group: 'shape', label: 'Control padding X', default: '10px' },
    { name: '--card-padding', group: 'shape', label: 'Card padding', default: '12px' },
    { name: '--row-py', group: 'shape', label: 'Row padding Y', default: '6px' },
    { name: '--row-px', group: 'shape', label: 'Row padding X', default: '8px' },
    ...TEXT_STYLES.flatMap((s) => textTokens(s, SCALE[s])),
    ...TEXT_ROLES.flatMap((r) => textTokens(r, ROLE_STYLE[r]))
];
