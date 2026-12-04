import '../../app.css';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import ListFixture from './__fixtures__/ListFixture.svelte';
describe('ListRow', () => {
    it('a row with href is a link that hovers one layer up', async () => {
        const s = await render(ListFixture, {});
        const row = s.getByTestId('link-row');
        expect(row.element().tagName).toBe('A');
        await expect.element(row).toHaveClass('hover:bg-layer-1');
        expect(getComputedStyle(row.element()).boxShadow).toBe('none');
    });
    it('long titles truncate and the amount stays on one line', async () => {
        const s = await render(ListFixture, {});
        const title = s.getByText('Mercado Livre Marketplace Eletrônicos Ltda').element();
        expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
        expect(getComputedStyle(title).textOverflow).toBe('ellipsis');
        const amount = s.getByText('R$ 389,90').element();
        expect(amount.offsetHeight).toBe(18);
    });
    it('a title note sits muted on the title line and stays visible when the title truncates', async () => {
        const s = await render(ListFixture, {});
        const title = s.getByText('Pra casa depois do trabalho e do mercado').element();
        const note = s.getByText('· 99').element();
        expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
        await expect.element(s.getByText('· 99')).toHaveClass('text-muted');
        expect(Math.abs(note.getBoundingClientRect().top - title.getBoundingClientRect().top)).toBeLessThan(2);
        expect(note.scrollWidth).toBe(note.clientWidth);
    });
    it('a row without href or onclick is not interactive', async () => {
        const s = await render(ListFixture, {});
        const row = s.getByTestId('static-row').element();
        expect(row.tagName).toBe('DIV');
        expect(row.querySelector('a, button')).toBeNull();
    });
    it('group label is an overline', async () => {
        const s = await render(ListFixture, {});
        await expect.element(s.getByText('Today')).toHaveClass('text-overline');
    });
});
