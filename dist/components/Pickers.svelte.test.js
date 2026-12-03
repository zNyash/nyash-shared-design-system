import '../../app.css';
import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import PickersFixture from './__fixtures__/PickersFixture.svelte';
const optionNames = () => [...document.querySelectorAll('[role="option"]')].map((o) => o.textContent?.trim());
describe('Combobox', () => {
    it('matches accent-insensitively', async () => {
        const s = await render(PickersFixture, {});
        await s.getByRole('combobox', { name: 'Where' }).fill('farm');
        await expect.element(page.getByRole('option', { name: 'Farmácia' })).toBeVisible();
    });
    it('lists prefix matches before substring matches', async () => {
        const s = await render(PickersFixture, {});
        await s.getByRole('combobox', { name: 'Where' }).fill('m');
        await expect.element(page.getByRole('option', { name: 'Mercado Livre' })).toBeVisible();
        expect(optionNames()).toEqual(['Mercado Livre', 'Farmácia']);
    });
    it('keeps free text that matches nothing', async () => {
        const s = await render(PickersFixture, {});
        await s.getByRole('combobox', { name: 'Where' }).fill('Padaria');
        await s.getByRole('button', { name: 'elsewhere' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('Padaria|2026-12-02|2026-12');
    });
    it('picking a suggestion sets the value', async () => {
        const s = await render(PickersFixture, {});
        await s.getByRole('combobox', { name: 'Where' }).fill('ub');
        await page.getByRole('option', { name: 'Uber' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('Uber|2026-12-02|2026-12');
    });
});
describe('DatePicker', () => {
    it('clicking a day sets the date', async () => {
        const s = await render(PickersFixture, {});
        await s.getByRole('button', { name: /^Purchased/ }).click();
        await page.getByText('15', { exact: true }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('|2026-12-15|2026-12');
    });
});
describe('MonthPicker', () => {
    it('navigates years and picks a month', async () => {
        const s = await render(PickersFixture, {});
        await s.getByRole('button', { name: /^Statement/ }).click();
        await page.getByRole('button', { name: 'Next year' }).click();
        await page.getByRole('button', { name: 'Mar' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('|2026-12-02|2027-3');
        await userEvent.keyboard('{Escape}');
    });
});
