import { describe, expect, it } from 'vitest';
import { digitsToCents, formatCents, MAX_CENTS, popDigit, pushDigit } from './atm';
const plain = (s) => s.replace(/\s/g, ' ');
describe('ATM-style cents', () => {
    it('pushes digits in from the right', () => {
        expect(pushDigit(0, 1)).toBe(1);
        expect(pushDigit(12, 4)).toBe(124);
    });
    it('pops the last digit', () => {
        expect(popDigit(124050)).toBe(12405);
        expect(popDigit(0)).toBe(0);
    });
    it('keeps only digits from pasted text', () => {
        expect(digitsToCents('R$ 1.240,50')).toBe(124050);
        expect(digitsToCents('abc12')).toBe(12);
    });
    it('caps at MAX_CENTS', () => {
        expect(digitsToCents('9'.repeat(15))).toBe(999_999_999_999);
        expect(pushDigit(MAX_CENTS, 9)).toBe(MAX_CENTS);
    });
    it('formats with the app locale and currency', () => {
        expect(plain(formatCents(124050, 'pt-BR', 'BRL'))).toBe('R$ 1.240,50');
        expect(plain(formatCents(0, 'pt-BR', 'BRL'))).toBe('R$ 0,00');
    });
});
