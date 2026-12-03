import '../../app.css';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import ButtonFixture from './__fixtures__/ButtonFixture.svelte';
import { computed, tabTo } from '../test-utils';
const accent = () => computed('color: var(--accent)', 'color');
describe('Button', () => {
    it('secondary on the page is layer-1', async () => {
        const s = await render(ButtonFixture, {});
        await expect.element(s.getByTestId('btn')).toHaveClass('bg-layer-1');
    });
    it('secondary inside a card is layer-2 and hovers to layer-3', async () => {
        const s = await render(ButtonFixture, { inCard: true });
        const btn = s.getByTestId('btn');
        await expect.element(btn).toHaveClass('bg-layer-2');
        await expect.element(btn).toHaveClass('hover:bg-layer-3');
    });
    it('primary is filled with the accent', async () => {
        const s = await render(ButtonFixture, { variant: 'primary' });
        await expect.element(s.getByTestId('btn')).toHaveClass('bg-accent');
    });
    it('keyboard focus shows the accent ring', async () => {
        const s = await render(ButtonFixture, {});
        const el = s.getByTestId('btn').element();
        await tabTo(el);
        expect(document.activeElement).toBe(el);
        expect(getComputedStyle(el).boxShadow).toContain(accent());
    });
    it('a mouse click leaves no ring', async () => {
        const s = await render(ButtonFixture, {});
        await s.getByTestId('btn').click();
        const el = s.getByTestId('btn').element();
        expect(getComputedStyle(el).boxShadow).toBe('none');
    });
    it('hovering a secondary button shows no ring', async () => {
        const s = await render(ButtonFixture, {});
        await s.getByTestId('btn').hover();
        const el = s.getByTestId('btn').element();
        expect(getComputedStyle(el).boxShadow).toBe('none');
    });
    it('icon-only takes its label as aria-label', async () => {
        const s = await render(ButtonFixture, { iconOnly: true, label: 'Close' });
        await expect.element(s.getByTestId('btn')).toHaveAttribute('aria-label', 'Close');
    });
    it('href renders an anchor', async () => {
        const s = await render(ButtonFixture, { href: '/x' });
        expect(s.getByTestId('btn').element().tagName).toBe('A');
    });
});
