import '../../app.css';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import ChartsFixture from './__fixtures__/ChartsFixture.svelte';
describe('BarList', () => {
    it('sorts by value and scales the largest bar to full width', async () => {
        const s = await render(ChartsFixture, {});
        const rows = [...s.container.querySelectorAll('[data-bar-row]')];
        expect(rows.map((r) => r.dataset.barRow)).toEqual(['Food', 'Shopping', 'Transport']);
        const fill = rows[0].querySelector('[data-bar-fill]');
        expect(fill.style.width).toBe('100%');
    });
});
describe('ChartToggle + Donut', () => {
    it('switching to donut renders the donut', async () => {
        const s = await render(ChartsFixture, {});
        await s.getByRole('radio', { name: 'Donut' }).click();
        const svg = s.container.querySelector('svg[data-donut]');
        expect(svg).not.toBeNull();
        expect(svg.querySelectorAll('[data-segment]')).toHaveLength(3);
    });
    it('an all-zero donut shows only the empty track', async () => {
        const s = await render(ChartsFixture, { zeros: true });
        await s.getByRole('radio', { name: 'Donut' }).click();
        const svg = s.container.querySelector('svg[data-donut]');
        expect(svg.querySelector('[data-track]')).not.toBeNull();
        expect(svg.querySelectorAll('[data-segment]')).toHaveLength(0);
    });
});
