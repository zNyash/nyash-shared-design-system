import { describe, expect, it } from 'vitest';
import { cn } from './utils';
describe('cn', () => {
    it('merges and dedupes tailwind classes', () => {
        expect(cn('px-2', false && 'x', 'px-4')).toBe('px-4');
    });
    it('keeps a text style next to a text color (they are different groups)', () => {
        expect(cn('text-body', 'text-muted')).toBe('text-body text-muted');
        expect(cn('text-caption text-danger', 'text-label')).toBe('text-danger text-label');
    });
    it('knows the custom shadows and radii', () => {
        expect(cn('shadow-float', 'shadow-none')).toBe('shadow-none');
        expect(cn('rounded-control', 'rounded-container')).toBe('rounded-container');
    });
    it('knows the text roles and the small radius', () => {
        expect(cn('text-button', 'text-muted')).toBe('text-button text-muted');
        expect(cn('text-body', 'text-subtitle')).toBe('text-subtitle');
        expect(cn('rounded-small', 'rounded-control')).toBe('rounded-control');
    });
});
