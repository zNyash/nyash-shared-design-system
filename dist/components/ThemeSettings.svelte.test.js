import '../../app.css';
import { afterEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { flushSync } from 'svelte';
import { applyVars } from '../theme/engine';
import { createThemeStore } from '../theme/store.svelte';
import ThemeSettings from './ThemeSettings.svelte';
const memory = () => {
    let v = null;
    return { load: () => v, save: (x) => (v = x) };
};
const inline = (name) => document.documentElement.style.getPropertyValue(name);
afterEach(() => applyVars({}));
describe('ThemeSettings', () => {
    it('shows the neutral sliders only for Custom', async () => {
        const theme = createThemeStore({ key: 't', storage: memory() });
        const s = await render(ThemeSettings, { theme });
        expect(s.getByRole('slider', { name: 'Step' }).query()).toBeNull();
        theme.set('custom');
        flushSync();
        for (const name of ['Hue', 'Step', 'Tint', 'Base'])
            await expect.element(s.getByRole('slider', { name })).toBeInTheDocument();
    });
    it('moving a slider rethemes the page', async () => {
        const theme = createThemeStore({ key: 't', storage: memory() });
        theme.set('custom');
        const s = await render(ThemeSettings, { theme });
        const step = s.getByRole('slider', { name: 'Step' }).element();
        step.value = '7';
        step.dispatchEvent(new Event('input', { bubbles: true }));
        expect(inline('--step')).toBe('7');
    });
    it('a custom primary color shows its sliders, and Reset clears everything', async () => {
        const theme = createThemeStore({ key: 't', storage: memory() });
        const s = await render(ThemeSettings, { theme });
        await s.getByRole('radio', { name: 'Custom' }).click();
        await expect.element(s.getByRole('slider', { name: 'Strength' })).toBeInTheDocument();
        expect(inline('--accent')).not.toBe('');
        await s.getByRole('button', { name: 'Reset' }).click();
        expect(inline('--accent')).toBe('');
        await expect.element(s.getByRole('combobox', { name: 'Preset' })).toHaveTextContent('Default');
    });
});
