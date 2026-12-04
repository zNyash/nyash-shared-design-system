import '../../app.css';
import { afterEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { createRawSnippet } from 'svelte';
import Badge from './Badge.svelte';
import Button from './Button.svelte';
import Card from './Card.svelte';
import Input from './Input.svelte';
import ListRow from './ListRow.svelte';
const root = document.documentElement;
const set = [];
function token(name, value) {
    root.style.setProperty(name, value);
    set.push(name);
}
afterEach(() => {
    for (const n of set.splice(0))
        root.style.removeProperty(n);
});
const text = (t) => createRawSnippet(() => ({ render: () => `<span>${t}</span>` }));
const style = (el) => getComputedStyle(el);
describe('components read size tokens', () => {
    it('buttons and inputs follow --control-height', async () => {
        token('--control-height', '40px');
        const b = await render(Button, { children: text('Save') });
        const i = await render(Input, { placeholder: 'Search' });
        expect(b.getByRole('button').element().getBoundingClientRect().height).toBe(40);
        expect(i.getByPlaceholder('Search').element().getBoundingClientRect().height).toBe(40);
    });
    it('button padding follows --control-px', async () => {
        token('--control-px', '20px');
        const b = await render(Button, { children: text('Save') });
        expect(style(b.getByRole('button').element()).paddingLeft).toBe('20px');
    });
    it('card padding follows --card-padding', async () => {
        token('--card-padding', '20px');
        const c = await render(Card, { children: text('Body'), 'data-testid': 'card' });
        expect(style(c.getByTestId('card').element()).paddingTop).toBe('20px');
    });
    it('list rows follow --row-px and --row-py', async () => {
        token('--row-px', '12px');
        token('--row-py', '9px');
        const r = await render(ListRow, { title: 'iFood', 'data-testid': 'row' });
        const s = style(r.getByTestId('row').element());
        expect(s.paddingLeft).toBe('12px');
        expect(s.marginLeft).toBe('-12px');
        expect(s.paddingTop).toBe('9px');
    });
    it('button text follows --text-button-size', async () => {
        token('--text-button-size', '17px');
        const b = await render(Button, { children: text('Save') });
        expect(style(b.getByRole('button').element()).fontSize).toBe('17px');
    });
    it('badge follows --small-radius', async () => {
        token('--small-radius', '3px');
        const b = await render(Badge, { children: text('New'), 'data-testid': 'badge' });
        expect(style(b.getByTestId('badge').element()).borderTopLeftRadius).toBe('3px');
    });
});
