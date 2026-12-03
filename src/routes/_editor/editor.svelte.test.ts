import { afterEach, describe, expect, it } from 'vitest';
import { applyOverrides, exportCss, exportTheme, importCss } from './editor';

const inline = (name: string) => document.documentElement.style.getPropertyValue(name);

afterEach(() => applyOverrides({}));

describe('exportCss', () => {
	it('lists only tokens that differ from the library defaults', () => {
		expect(exportCss({ '--step': '6', '--control-radius': '2px' })).toBe(':root {\n  --step: 6;\n}');
	});

	it('is an empty block when nothing changed', () => {
		expect(exportCss({})).toBe(':root {\n}');
	});

	it('adds the status chroma that goes with a changed hue', () => {
		const css = exportCss({ '--hue': '25' });
		expect(css).toContain('  --hue: 25;');
		expect(css).toContain('  --danger-c: 0.18;');
		expect(css).toContain('  --success-c: 0.16;');
	});
});

describe('importCss', () => {
	it('keeps only known tokens', () => {
		expect(importCss(':root { --hue: 120; --foo: 1; garbage }')).toEqual({ '--hue': '120' });
	});

	it('round-trips an export', () => {
		const o = { '--step': '6', '--surface': '#32302f', '--card-padding': '16px' };
		expect(importCss(exportCss(o))).toEqual(o);
	});
});

describe('exportTheme', () => {
	it('turns knobs and colors into a theme object and drops sizes', () => {
		const src = exportTheme({ '--step': '6', '--surface': '#32302f', '--card-padding': '16px' }, 'mine', 'Mine');
		expect(src).toContain("id: 'mine'");
		expect(src).toContain("label: 'Mine'");
		expect(src).toContain('knobs: { step: 6 }');
		expect(src).toContain("surface: '#32302f'");
		expect(src).not.toContain('card-padding');
	});
});

describe('applyOverrides', () => {
	it('clears tokens the last call set', () => {
		applyOverrides({ '--hue': '10', '--card-padding': '20px' });
		expect(inline('--hue')).toBe('10');
		expect(inline('--danger-c')).not.toBe('');
		applyOverrides({});
		expect(inline('--hue')).toBe('');
		expect(inline('--card-padding')).toBe('');
		expect(inline('--danger-c')).toBe('');
	});
});
