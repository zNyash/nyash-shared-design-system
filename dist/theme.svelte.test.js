import '../app.css';
import { afterEach, describe, expect, it } from 'vitest';
import { applyVars, resolveTheme } from './theme/engine';
import { computed, parseOklch } from './test-utils';
import { TOKENS } from './theme/tokens';
const root = document.documentElement;
const applyTheme = (knobs) => applyVars(resolveTheme({ id: 'test', label: 'Test', knobs }));
const probe = (name, value) => {
    const el = document.createElement('div');
    el.style.setProperty('--probe', value);
    document.body.append(el);
    const v = getComputedStyle(el).getPropertyValue('--probe').trim();
    el.remove();
    return v;
};
const styled = (className) => {
    const el = document.createElement('div');
    el.className = className;
    el.textContent = 'x';
    document.body.append(el);
    return el;
};
const SET = ['--base', '--control-radius', '--text-body-strong-size', '--text-button-size'];
afterEach(() => {
    applyVars({});
    for (const n of SET)
        root.style.removeProperty(n);
});
describe('theme.css', () => {
    it('computes layer-1 from step and k', () => {
        applyTheme({ hue: 250, step: 6, k: 0.0013 });
        const c = parseOklch(computed('background: var(--layer-1)'));
        expect(c.l).toBeCloseTo(0.24, 4);
        expect(c.c).toBeCloseTo(0.0312, 4);
        expect(c.h).toBeCloseTo(250, 1);
    });
    it('crust is the darkest layer', () => {
        applyTheme({ hue: 250, step: 6, k: 0.0013 });
        const c = parseOklch(computed('background: var(--crust)'));
        expect(c.l).toBeCloseTo(0.12, 4);
        expect(c.c).toBeCloseTo(0.0156, 4);
    });
    it('boosts danger chroma when the hue sits on it', () => {
        applyTheme({ hue: 25, step: 5, k: 0.0011 });
        const c = parseOklch(computed('background: var(--danger)'));
        expect(c.l).toBeCloseTo(0.75, 3);
        expect(c.c).toBeCloseTo(0.18, 3);
        expect(c.h).toBeCloseTo(25, 1);
    });
    it('page background is surface', () => {
        const body = parseOklch(getComputedStyle(document.body).backgroundColor);
        const surface = parseOklch(computed('background: var(--surface)'));
        expect(body.l).toBeCloseTo(surface.l, 4);
    });
    it('tint utility puts the color at 10% alpha behind its text', () => {
        const el = document.createElement('span');
        el.className = 'tint-cat-3';
        document.body.append(el);
        const bg = parseOklch(getComputedStyle(el).backgroundColor);
        const fg = parseOklch(getComputedStyle(el).color);
        el.remove();
        expect(bg.a).toBeCloseTo(0.1, 3);
        expect(bg.h).toBeCloseTo(fg.h, 1);
        expect(fg.h).toBeCloseTo(110, 1);
    });
    it('base lifts every layer', () => {
        applyTheme({ hue: 250, step: 6, k: 0.0013 });
        root.style.setProperty('--base', '20');
        expect(parseOklch(computed('background: var(--crust)')).l).toBeCloseTo(0.2, 4);
        expect(parseOklch(computed('background: var(--layer-1)')).l).toBeCloseTo(0.32, 4);
    });
    it('muted text is --text-muted', () => {
        const c = parseOklch(computed('color: var(--text-muted)', 'color'));
        expect(c.l).toBeCloseTo(0.7, 3);
        expect(c.c).toBeCloseTo(0.03, 3);
    });
    it('radius is a runtime token', () => {
        root.style.setProperty('--control-radius', '7px');
        const el = styled('rounded-control');
        expect(getComputedStyle(el).borderTopLeftRadius).toBe('7px');
        el.remove();
    });
    it('text roles are runtime tokens that follow the scale', () => {
        const el = styled('text-button');
        expect(getComputedStyle(el).fontSize).toBe('13px');
        expect(getComputedStyle(el).fontWeight).toBe('500');
        root.style.setProperty('--text-body-strong-size', '20px');
        expect(getComputedStyle(el).fontSize).toBe('20px');
        root.style.setProperty('--text-button-size', '9px');
        expect(getComputedStyle(el).fontSize).toBe('9px');
        el.remove();
    });
    it('registry defaults match theme.css', () => {
        const rows = TOKENS.filter((t) => t.group === 'shape' || t.group === 'text');
        expect(rows.length).toBeGreaterThan(50);
        for (const t of rows) {
            const actual = getComputedStyle(root).getPropertyValue(t.name).trim();
            expect(actual, t.name).toBe(probe(t.name, t.default));
        }
    });
});
