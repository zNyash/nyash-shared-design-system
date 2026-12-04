import '../../app.css';
import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import OverlayFixture from './__fixtures__/OverlayFixture.svelte';
afterEach(async () => {
    await page.viewport(1024, 768);
});
/** Geometry is checked at rest, after the open animation finishes. */
async function settled(el) {
    await Promise.all(el.getAnimations().map((a) => a.finished));
    return el.getBoundingClientRect();
}
async function openModal() {
    const s = await render(OverlayFixture, {});
    await s.getByRole('button', { name: 'Open' }).click();
    const dialog = page.getByRole('dialog');
    await expect.element(dialog).toBeVisible();
    return { s, dialog };
}
describe('Modal', () => {
    it('sits on layer-2 and its contents nest from there', async () => {
        const { dialog } = await openModal();
        await expect.element(dialog).toHaveClass('bg-layer-2');
        await expect.element(page.getByTestId('modal-card')).toHaveClass('bg-layer-3');
    });
    it('Escape closes it and unsets open', async () => {
        const { s } = await openModal();
        await userEvent.keyboard('{Escape}');
        await expect.element(s.getByTestId('state')).toHaveTextContent('false|nubank|0');
    });
    it('is a bottom sheet on phones and centered on desktop', async () => {
        await page.viewport(375, 700);
        const { dialog } = await openModal();
        const phone = await settled(dialog.element());
        expect(Math.round(phone.bottom)).toBe(700);
        expect(Math.round(phone.width)).toBe(375);
        await userEvent.keyboard('{Escape}');
        await page.viewport(1024, 768);
        await page.getByRole('button', { name: 'Open' }).click();
        await expect.element(page.getByRole('dialog')).toBeVisible();
        const desk = await settled(page.getByRole('dialog').element());
        expect(Math.round(desk.bottom)).toBeLessThan(768);
        expect(Math.round(desk.width)).toBe(440);
    });
});
describe('Select', () => {
    it('choosing an option updates the bound value', async () => {
        const s = await render(OverlayFixture, {});
        await s.getByRole('combobox', { name: 'Card' }).click();
        await page.getByRole('option', { name: 'Inter' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('false|inter|0');
    });
});
describe('Menu', () => {
    it('selecting an item calls onSelect once', async () => {
        const s = await render(OverlayFixture, {});
        await s.getByRole('button', { name: 'Actions' }).click();
        await page.getByRole('menuitem', { name: 'Delete' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('false|nubank|1');
    });
});
