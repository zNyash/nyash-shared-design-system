import { describe, expect, it } from 'vitest';
import { donutSegments } from './donut';
describe('donutSegments', () => {
    it('splits the ring cumulatively by value', () => {
        expect(donutSegments([1, 1, 2])).toEqual([
            { start: 0, end: 0.25 },
            { start: 0.25, end: 0.5 },
            { start: 0.5, end: 1 }
        ]);
    });
    it('returns nothing when the total is zero', () => {
        expect(donutSegments([0, 0])).toEqual([]);
    });
    it('treats negative values as zero', () => {
        expect(donutSegments([-5, 5])).toEqual([
            { start: 0, end: 0 },
            { start: 0, end: 1 }
        ]);
    });
});
