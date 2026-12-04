import '../../app.css';
import { afterEach, describe, expect, it } from 'vitest';
import { applyVars, DEFAULT_KNOBS, readKnobs, resolveTheme } from './engine';
import { PRESETS } from './presets';
const gruvbox = PRESETS.find((p) => p.id === 'gruvbox-material');
const root = () => document.documentElement;
afterEach(() => applyVars({}));
describe('resolveTheme', () => {
    it('the default preset sets nothing (the app block stays in charge)', () => {
        expect(resolveTheme(PRESETS[0])).toEqual({});
    });
    it('emits only the knobs a theme sets, plus status chroma for its hue', () => {
        const vars = resolveTheme({ id: 'x', label: 'x', knobs: { hue: 120 } });
        expect(vars['--hue']).toBe('120');
        expect(vars).toHaveProperty('--danger-c');
        expect(vars).toHaveProperty('--warning-c');
        expect(vars).toHaveProperty('--success-c');
        expect(vars).not.toHaveProperty('--step');
    });
    it('an accent sets accent, on-accent and status chroma from its own hue', () => {
        const vars = resolveTheme({ id: 'x', label: 'x', knobs: { hue: 250 }, accent: { hue: 30, chroma: 0.2 } });
        expect(vars['--accent']).toBe('oklch(75% 0.2 30)');
        expect(vars['--on-accent']).toBe('oklch(16% 0.06 30)');
        expect(vars['--danger-c']).toBe('0.177');
        expect(vars['--success-c']).toBe('0.16');
    });
    it('exact colors win over the accent', () => {
        const vars = resolveTheme(gruvbox);
        expect(vars['--accent']).toBe('#a9b665');
        expect(vars['--text-muted']).toBe('#a89984');
        expect(vars['--surface']).toBe('#32302f');
    });
});
describe('applyVars', () => {
    it('clears what the last theme set', () => {
        applyVars(resolveTheme(gruvbox));
        expect(root().style.getPropertyValue('--surface')).toBe('#32302f');
        applyVars({});
        expect(root().style.getPropertyValue('--surface')).toBe('');
        expect(root().style.getPropertyValue('--accent')).toBe('');
    });
});
describe('readKnobs', () => {
    it('reads the knobs from CSS, falling back to the defaults', () => {
        expect(readKnobs()).toEqual(DEFAULT_KNOBS);
        applyVars({ '--step': '7' });
        expect(readKnobs().step).toBe(7);
    });
});
