/** ATM-style money entry: digits fill in from the right, value kept in cents. */

/** 12 digits: R$ 9.999.999.999,99. */
export const MAX_CENTS = 999_999_999_999;
const MAX_DIGITS = String(MAX_CENTS).length;

/** Appends a digit on the right. Ignored if the result would pass MAX_CENTS. */
export function pushDigit(cents: number, digit: number): number {
	const next = cents * 10 + digit;
	return next > MAX_CENTS ? cents : next;
}

/** Removes the rightmost digit (Backspace). */
export function popDigit(cents: number): number {
	return Math.floor(cents / 10);
}

/** Pasted text → cents, keeping digits only and dropping any past the 12th. */
export function digitsToCents(text: string): number {
	const digits = text.replace(/\D/g, '').slice(0, MAX_DIGITS);
	return digits ? Number(digits) : 0;
}

export function formatCents(cents: number, locale: string, currency: string): string {
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).format(cents / 100);
}
