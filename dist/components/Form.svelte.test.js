import '../../app.css';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import FormFixture from './__fixtures__/FormFixture.svelte';
import { computed } from '../test-utils';
const shadow = (el) => getComputedStyle(el).boxShadow;
describe('Input', () => {
    it('sits one layer up, no ring at rest, accent ring on hover', async () => {
        const s = await render(FormFixture, {});
        const input = s.getByTestId('input');
        await expect.element(input).toHaveClass('bg-layer-1');
        await userEvent.unhover(input);
        expect(shadow(input.element())).toBe('none');
        await input.hover();
        expect(shadow(input.element())).toContain(computed('color: var(--accent)', 'color'));
    });
    it('invalid shows a danger ring at rest', async () => {
        const s = await render(FormFixture, { invalid: true });
        const input = s.getByTestId('input');
        await userEvent.unhover(input);
        expect(shadow(input.element())).toContain(computed('color: var(--danger)', 'color'));
    });
});
describe('SegmentedToggle', () => {
    it('click selects an option', async () => {
        const s = await render(FormFixture, {});
        await s.getByRole('radio', { name: 'Expense' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('expense|credit|10');
    });
    it('a disabled option cannot be chosen by click or arrow keys', async () => {
        const s = await render(FormFixture, {});
        await s.getByRole('radio', { name: 'Debit' }).click({ force: true });
        await expect.element(s.getByTestId('state')).toHaveTextContent('installment|credit|10');
        await s.getByRole('radio', { name: 'Credit' }).click();
        await userEvent.keyboard('{ArrowRight}');
        await expect.element(s.getByTestId('state')).toHaveTextContent('installment|credit|10');
    });
    it('clicking the selected option keeps it selected', async () => {
        const s = await render(FormFixture, {});
        await s.getByRole('radio', { name: 'Installment' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('installment|credit|10');
    });
});
describe('NumberInput', () => {
    it('clamps to max with the plus button and on blur', async () => {
        const s = await render(FormFixture, {});
        const field = s.getByRole('spinbutton', { name: 'Installments' });
        await field.fill('99');
        await userEvent.keyboard('{Tab}');
        await expect.element(s.getByTestId('state')).toHaveTextContent('installment|credit|24');
        await s.getByRole('button', { name: 'Increase' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('installment|credit|24');
        await s.getByRole('button', { name: 'Decrease' }).click();
        await expect.element(s.getByTestId('state')).toHaveTextContent('installment|credit|23');
    });
});
