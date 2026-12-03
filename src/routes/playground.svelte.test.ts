import '../app.css';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Playground from './+page.svelte';

function slide(el: Element, value: string) {
	const input = el as HTMLInputElement;
	input.value = value;
	input.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('theme editor', () => {
	it('sliders retheme the page live and update the CSS to copy', async () => {
		const s = await render(Playground, {});
		slide(s.getByRole('slider', { name: 'Step' }).element(), '6');
		slide(s.getByRole('slider', { name: 'Tint' }).element(), '0.0013');
		const css = () => s.getByTestId('theme-css').element().textContent ?? '';
		await expect.poll(css).toContain('--step: 6;');
		expect(css()).toContain('--k: 0.0013;');
		expect(document.documentElement.style.getPropertyValue('--step')).toBe('6');
		expect(document.documentElement.style.getPropertyValue('--k')).toBe('0.0013');
	});

	it('shows all seven layers with their L and C', async () => {
		const s = await render(Playground, {});
		for (const name of ['crust', 'surface', 'layer-1', 'layer-5'])
			await expect.element(s.getByTestId(`swatch-${name}`)).toBeInTheDocument();
		const text = s.getByTestId('swatch-layer-1').element().textContent ?? '';
		expect(text).toMatch(/L22 C0\.0242/);
	});

	it('a color can be set by hand and shows up in the export', async () => {
		const s = await render(Playground, {});
		const field = s.getByRole('textbox', { name: 'Surface' }).element() as HTMLInputElement;
		field.value = '#32302f';
		field.dispatchEvent(new Event('input', { bubbles: true }));
		await expect.poll(() => s.getByTestId('theme-css').element().textContent).toContain('--surface: #32302f;');
		expect(document.documentElement.style.getPropertyValue('--surface')).toBe('#32302f');
	});

	it('sizes are editable too', async () => {
		const s = await render(Playground, {});
		const field = s.getByRole('spinbutton', { name: 'Card padding' }).element() as HTMLInputElement;
		field.value = '16';
		field.dispatchEvent(new Event('input', { bubbles: true }));
		await expect.poll(() => s.getByTestId('theme-css').element().textContent).toContain('--card-padding: 16px;');
	});

	it('import reads a pasted block back in', async () => {
		const s = await render(Playground, {});
		await s.getByRole('button', { name: 'Import' }).click();
		const area = s.getByRole('textbox', { name: 'CSS to import' }).element() as HTMLTextAreaElement;
		area.value = ':root { --step: 7; }';
		area.dispatchEvent(new Event('input', { bubbles: true }));
		await s.getByRole('button', { name: 'Load' }).click();
		await expect.poll(() => s.getByTestId('theme-css').element().textContent).toContain('--step: 7;');
	});
});
