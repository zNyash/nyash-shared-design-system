import '../../app.css';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import CurrencyFixture from './__fixtures__/CurrencyFixture.svelte';
const plain = (s) => s.replace(/\s/g, ' ');
function beforeinput(el, inputType, data = null) {
    el.dispatchEvent(new InputEvent('beforeinput', { inputType, data, cancelable: true, bubbles: true }));
}
async function setup(start = 0) {
    const s = await render(CurrencyFixture, { start });
    const input = s.getByRole('textbox', { name: 'Total price' });
    return { s, input, el: input.element() };
}
describe('CurrencyInput (ATM-style)', () => {
    it('typing fills digits from the right', async () => {
        const { s, input, el } = await setup();
        await input.click();
        await userEvent.keyboard('124050');
        await expect.element(s.getByTestId('cents')).toHaveTextContent('124050');
        expect(plain(el.value)).toBe('R$ 1.240,50');
        expect(el.inputMode).toBe('numeric');
    });
    it('backspace removes the last digit', async () => {
        const { s, input } = await setup(124050);
        await input.click();
        await userEvent.keyboard('{Backspace}');
        await expect.element(s.getByTestId('cents')).toHaveTextContent('12405');
    });
    it('letters are ignored', async () => {
        const { s, input } = await setup();
        await input.click();
        await userEvent.keyboard('a1b2');
        await expect.element(s.getByTestId('cents')).toHaveTextContent('12');
    });
    it('paste keeps only the digits', async () => {
        const { s, el } = await setup();
        beforeinput(el, 'insertFromPaste', 'R$ 99,90');
        await expect.element(s.getByTestId('cents')).toHaveTextContent('9990');
    });
    it('Android keyboards (beforeinput only) still work', async () => {
        const { s, el } = await setup(12);
        beforeinput(el, 'insertText', '7');
        await expect.element(s.getByTestId('cents')).toHaveTextContent('127');
        beforeinput(el, 'deleteContentBackward');
        await expect.element(s.getByTestId('cents')).toHaveTextContent('12');
    });
    it('too many digits stop at the maximum', async () => {
        const { s, el } = await setup();
        beforeinput(el, 'insertFromPaste', '9'.repeat(15));
        await expect.element(s.getByTestId('cents')).toHaveTextContent('999999999999');
        beforeinput(el, 'insertText', '9');
        await expect.element(s.getByTestId('cents')).toHaveTextContent('999999999999');
    });
});
