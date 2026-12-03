import '../../app.css';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import NestedCards from './__fixtures__/NestedCards.svelte';
describe('Card nesting', () => {
    it('a card on the page is layer-1', async () => {
        const screen = await render(NestedCards, { depth: 1 });
        await expect.element(screen.getByTestId('innermost')).toHaveClass('bg-layer-1');
    });
    it('a card in a card is layer-2', async () => {
        const screen = await render(NestedCards, { depth: 2 });
        await expect.element(screen.getByTestId('card-2')).toHaveClass('bg-layer-1');
        await expect.element(screen.getByTestId('innermost')).toHaveClass('bg-layer-2');
    });
    it('clamps at layer-5 when nested deeper', async () => {
        const screen = await render(NestedCards, { depth: 7 });
        await expect.element(screen.getByTestId('innermost')).toHaveClass('bg-layer-5');
    });
    it('has no ring or shadow unless opted in', async () => {
        const screen = await render(NestedCards, { depth: 1 });
        const el = screen.getByTestId('innermost').element();
        expect(getComputedStyle(el).boxShadow).toBe('none');
    });
});
