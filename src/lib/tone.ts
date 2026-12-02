export type Tone =
	| 'accent'
	| 'danger'
	| 'warning'
	| 'success'
	| 'cat-1'
	| 'cat-2'
	| 'cat-3'
	| 'cat-4'
	| 'cat-5'
	| 'cat-6'
	| 'cat-7'
	| 'cat-8';

// Literal class strings so Tailwind can find them.
export const TONE_TINT: Record<Tone, string> = {
	accent: 'tint-accent',
	danger: 'tint-danger',
	warning: 'tint-warning',
	success: 'tint-success',
	'cat-1': 'tint-cat-1',
	'cat-2': 'tint-cat-2',
	'cat-3': 'tint-cat-3',
	'cat-4': 'tint-cat-4',
	'cat-5': 'tint-cat-5',
	'cat-6': 'tint-cat-6',
	'cat-7': 'tint-cat-7',
	'cat-8': 'tint-cat-8'
};

export const TONE_BG: Record<Tone, string> = {
	accent: 'bg-accent',
	danger: 'bg-danger',
	warning: 'bg-warning',
	success: 'bg-success',
	'cat-1': 'bg-cat-1',
	'cat-2': 'bg-cat-2',
	'cat-3': 'bg-cat-3',
	'cat-4': 'bg-cat-4',
	'cat-5': 'bg-cat-5',
	'cat-6': 'bg-cat-6',
	'cat-7': 'bg-cat-7',
	'cat-8': 'bg-cat-8'
};

export const TONE_TEXT: Record<Tone, string> = {
	accent: 'text-accent',
	danger: 'text-danger',
	warning: 'text-warning',
	success: 'text-success',
	'cat-1': 'text-cat-1',
	'cat-2': 'text-cat-2',
	'cat-3': 'text-cat-3',
	'cat-4': 'text-cat-4',
	'cat-5': 'text-cat-5',
	'cat-6': 'text-cat-6',
	'cat-7': 'text-cat-7',
	'cat-8': 'text-cat-8'
};
