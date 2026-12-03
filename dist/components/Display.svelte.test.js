import '../../app.css';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import DisplayFixture from './__fixtures__/DisplayFixture.svelte';
import { computed, parseOklch } from '../test-utils';
describe('Badge', () => {
    it('is a tint: tone-colored text on the same color at 10%', async () => {
        const s = await render(DisplayFixture, {});
        const el = s.getByTestId('badge').element();
        const fg = parseOklch(getComputedStyle(el).color);
        const bg = parseOklch(getComputedStyle(el).backgroundColor);
        const cat3 = parseOklch(computed('color: var(--cat-3)', 'color'));
        expect(fg.h).toBeCloseTo(cat3.h, 1);
        expect(fg.c).toBeCloseTo(cat3.c, 3);
        expect(bg.a).toBeCloseTo(0.1, 3);
        expect(getComputedStyle(el).borderRadius).toBe('0px');
    });
});
describe('ProgressBar', () => {
    it('clamps above 1 to full', async () => {
        const s = await render(DisplayFixture, { progress: 1.4 });
        const bar = s.getByRole('progressbar', { name: 'Limit used' });
        await expect.element(bar).toHaveAttribute('aria-valuenow', '100');
        const fill = bar.element().firstElementChild;
        expect(fill.style.width).toBe('100%');
    });
    it('clamps below 0 to empty', async () => {
        const s = await render(DisplayFixture, { progress: -1 });
        await expect
            .element(s.getByRole('progressbar', { name: 'Limit used' }))
            .toHaveAttribute('aria-valuenow', '0');
    });
});
describe('StatTile', () => {
    it('large tiles use the value text style', async () => {
        const s = await render(DisplayFixture, {});
        await expect.element(s.getByText('R$ 1.240,50')).toHaveClass('text-value');
    });
    it('follows the nesting rule inside a card', async () => {
        const s = await render(DisplayFixture, {});
        await expect.element(s.getByTestId('tile-lg')).toHaveClass('bg-layer-1');
        await expect.element(s.getByTestId('tile-nested')).toHaveClass('bg-layer-2');
    });
});
