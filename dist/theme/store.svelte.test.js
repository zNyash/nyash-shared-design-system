import '../../app.css';
import { afterEach, describe, expect, it } from 'vitest';
import { applyVars, DEFAULT_KNOBS } from './engine';
import { createThemeStore } from './store.svelte';
const KEY = 'test.theme';
const inline = (name) => document.documentElement.style.getPropertyValue(name);
function memory(initial = null) {
    const s = {
        value: initial,
        saves: [],
        load: () => s.value,
        save: (v) => {
            s.value = v;
            s.saves.push(v);
        }
    };
    return s;
}
const saved = (m) => JSON.parse(m.value ?? 'null');
afterEach(() => applyVars({}));
describe('theme store', () => {
    it('applies and saves a preset with its resolved variables', () => {
        const m = memory();
        const theme = createThemeStore({ key: KEY, storage: m });
        theme.set('gruvbox-material');
        expect(inline('--surface')).toBe('#32302f');
        expect(saved(m)).toMatchObject({ v: 1, id: 'gruvbox-material', vars: { '--surface': '#32302f' } });
        expect(theme.choice.id).toBe('gruvbox-material');
    });
    it('lists the presets with Custom last', () => {
        const theme = createThemeStore({ key: KEY, storage: memory() });
        expect(theme.options.map((o) => o.id)).toEqual(['default', 'gruvbox-material', 'custom']);
    });
    it('custom starts from the app knobs and changes one at a time', () => {
        const theme = createThemeStore({ key: KEY, storage: memory() });
        theme.set('custom');
        theme.setCustom({ step: 7 });
        expect(theme.choice.custom).toEqual({ ...DEFAULT_KNOBS, step: 7 });
        expect(theme.knobs.step).toBe(7);
        expect(inline('--step')).toBe('7');
    });
    it("a custom accent overrides a preset's exact accent, starting from the preset's", () => {
        const theme = createThemeStore({ key: KEY, storage: memory() });
        theme.set('gruvbox-material');
        expect(theme.startingAccent()).toEqual({ hue: 117, chroma: 0.11 });
        theme.setAccent({ hue: 30 });
        expect(inline('--accent')).toBe('oklch(75% 0.11 30)');
        expect(inline('--surface')).toBe('#32302f');
        theme.setAccent(undefined);
        expect(inline('--accent')).toBe('#a9b665');
    });
    it('reset clears every inline variable and the saved value', () => {
        const m = memory();
        const theme = createThemeStore({ key: KEY, storage: m });
        theme.set('gruvbox-material');
        theme.reset();
        expect(inline('--surface')).toBe('');
        expect(inline('--accent')).toBe('');
        expect(m.saves.at(-1)).toBeNull();
        expect(theme.choice).toEqual({ id: 'default' });
    });
    it('restores a saved choice on creation', () => {
        const m = memory(JSON.stringify({ v: 1, id: 'gruvbox-material', vars: {} }));
        const theme = createThemeStore({ key: KEY, storage: m });
        expect(theme.choice.id).toBe('gruvbox-material');
        expect(inline('--surface')).toBe('#32302f');
        expect(saved(m).vars['--surface']).toBe('#32302f');
    });
});
describe('theme store with bad saved values', () => {
    it("falls back to Default for the tracker's old format", () => {
        const m = memory('{"preset":"gruvbox-material","primary":{"hue":10,"chroma":0.1}}');
        const theme = createThemeStore({ key: KEY, storage: m });
        expect(theme.choice).toEqual({ id: 'default' });
        expect(m.value).toBeNull();
        expect(inline('--surface')).toBe('');
    });
    it('falls back to Default for junk', () => {
        const theme = createThemeStore({ key: KEY, storage: memory('not json') });
        expect(theme.choice).toEqual({ id: 'default' });
    });
    it('falls back to Default for a preset that no longer exists', () => {
        const m = memory(JSON.stringify({ v: 1, id: 'gone', vars: { '--surface': 'red' } }));
        const theme = createThemeStore({ key: KEY, storage: m });
        expect(theme.choice).toEqual({ id: 'default' });
        expect(inline('--surface')).toBe('');
    });
    it('clamps out-of-range knobs and replaces non-numbers with the app knobs', () => {
        const raw = { v: 1, id: 'custom', custom: { hue: 999, step: 'x', k: 0.001, base: 12 }, vars: {} };
        const theme = createThemeStore({ key: KEY, storage: memory(JSON.stringify(raw)) });
        expect(theme.choice.custom).toEqual({ hue: 360, step: DEFAULT_KNOBS.step, k: 0.001, base: 12 });
    });
    it('keeps working when storage throws', () => {
        const broken = {
            load: () => {
                throw new Error('blocked');
            },
            save: () => {
                throw new Error('blocked');
            }
        };
        const theme = createThemeStore({ key: KEY, storage: broken });
        expect(() => theme.set('gruvbox-material')).not.toThrow();
        expect(inline('--surface')).toBe('#32302f');
    });
    it('clears saved variables the library no longer sets', () => {
        document.documentElement.style.setProperty('--muted', 'red'); // what the pre-paint script applied
        const raw = { v: 1, id: 'gruvbox-material', vars: { '--muted': 'red', '--surface': '#32302f' } };
        createThemeStore({ key: KEY, storage: memory(JSON.stringify(raw)) });
        expect(inline('--muted')).toBe('');
        expect(inline('--surface')).toBe('#32302f');
    });
});
