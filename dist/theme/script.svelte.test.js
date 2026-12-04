import { afterEach, describe, expect, it } from 'vitest';
import { themeScript } from './script';
const KEY = 'test.script';
const inline = (name) => document.documentElement.style.getPropertyValue(name);
const run = () => new Function(themeScript(KEY))();
afterEach(() => {
    localStorage.removeItem(KEY);
    document.documentElement.style.removeProperty('--surface');
    document.documentElement.style.removeProperty('color');
});
describe('themeScript', () => {
    it('applies the saved variables', () => {
        localStorage.setItem(KEY, JSON.stringify({ v: 1, id: 'x', vars: { '--surface': 'red' } }));
        run();
        expect(inline('--surface')).toBe('red');
    });
    it('does nothing for an old-format value', () => {
        localStorage.setItem(KEY, '{"preset":"gruvbox-material"}');
        expect(run).not.toThrow();
        expect(inline('--surface')).toBe('');
    });
    it('does nothing for junk', () => {
        localStorage.setItem(KEY, 'nope');
        expect(run).not.toThrow();
        expect(inline('--surface')).toBe('');
    });
    it('only applies custom properties', () => {
        localStorage.setItem(KEY, JSON.stringify({ v: 1, id: 'x', vars: { color: 'red', '--surface': 'blue' } }));
        run();
        expect(document.documentElement.style.getPropertyValue('color')).toBe('');
        expect(inline('--surface')).toBe('blue');
    });
});
