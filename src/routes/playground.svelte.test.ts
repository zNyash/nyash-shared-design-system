import '../app.css';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Playground from './+page.svelte';
import { themeCss } from '#lib';

function slide(el: Element, value: string) {
	const input = el as HTMLInputElement;
	input.value = value;
	input.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('tuning playground', () => {
	it('sliders retheme the page live and update the CSS to copy', async () => {
		const s = await render(Playground, {});
		slide(s.getByRole('slider', { name: 'Step' }).element(), '6');
		slide(s.getByRole('slider', { name: 'Chroma k' }).element(), '0.0013');
		await expect
			.element(s.getByTestId('theme-css'))
			.toHaveTextContent(themeCss({ hue: 250, step: 6, k: 0.0013 }), { normalizeWhitespace: false });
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
});
