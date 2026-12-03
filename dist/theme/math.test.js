import { describe, expect, it } from 'vitest';
import { hueDistance, layerChroma, layerLightness, statusChroma, themeCss, themeVars } from './math';
describe('layers', () => {
    it('lightness steps from 12', () => {
        expect(layerLightness(0, 6)).toBe(12);
        expect(layerLightness(6, 6)).toBe(48);
    });
    it('chroma is lightness times k', () => {
        expect(layerChroma(2, 6, 0.0013)).toBeCloseTo(0.0312, 6);
    });
});
describe('hueDistance', () => {
    it('is circular', () => {
        expect(hueDistance(355, 25)).toBe(30);
        expect(hueDistance(10, 350)).toBe(20);
        expect(hueDistance(0, 360)).toBe(0);
    });
});
describe('statusChroma', () => {
    it('boosts up to 0.18 when the primary hue is close', () => {
        expect(statusChroma(25, 25)).toBeCloseTo(0.18);
        expect(statusChroma(40, 25)).toBeCloseTo(0.17);
    });
    it('stays at 0.16 at 30 degrees or more, across the wrap', () => {
        expect(statusChroma(55, 25)).toBeCloseTo(0.16);
        expect(statusChroma(355, 25)).toBeCloseTo(0.16);
        expect(statusChroma(250, 150)).toBeCloseTo(0.16);
    });
});
describe('themeVars / themeCss', () => {
    it('emits the knobs and boosted status chroma', () => {
        expect(themeVars({ hue: 150, step: 6, k: 0.0013 })).toEqual({
            '--hue': '150',
            '--step': '6',
            '--k': '0.0013',
            '--danger-c': '0.16',
            '--warning-c': '0.16',
            '--success-c': '0.18'
        });
    });
    it('formats a :root block', () => {
        expect(themeCss({ hue: 250, step: 6, k: 0.0013 })).toBe(':root {\n  --hue: 250;\n  --step: 6;\n  --k: 0.0013;\n  --danger-c: 0.16;\n  --warning-c: 0.16;\n  --success-c: 0.16;\n}');
    });
});
