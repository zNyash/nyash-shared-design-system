/** ATM-style money entry: digits fill in from the right, value kept in cents. */
/** 12 digits: R$ 9.999.999.999,99. */
export declare const MAX_CENTS = 999999999999;
/** Appends a digit on the right. Ignored if the result would pass MAX_CENTS. */
export declare function pushDigit(cents: number, digit: number): number;
/** Removes the rightmost digit (Backspace). */
export declare function popDigit(cents: number): number;
/** Pasted text → cents, keeping digits only and dropping any past the 12th. */
export declare function digitsToCents(text: string): number;
export declare function formatCents(cents: number, locale: string, currency: string): string;
