import '../app.css';
import { afterEach, describe, expect, it } from 'vitest';
import { applyTheme } from './theme/apply';
import { DEFAULT_THEME } from './theme/math';
import { computed, parseOklch } from './test-utils';
afterEach(() => applyTheme(DEFAULT_THEME));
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
});
