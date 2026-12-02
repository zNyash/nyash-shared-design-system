export interface DonutSegment {
	/** 0…1 around the ring */
	start: number;
	end: number;
}

/** Cumulative ring fractions. Negative values count as 0; a zero total gives no segments. */
export function donutSegments(values: number[]): DonutSegment[] {
	const clean = values.map((v) => Math.max(0, v || 0));
	const total = clean.reduce((a, b) => a + b, 0);
	if (total === 0) return [];
	let at = 0;
	return clean.map((v) => {
		const start = at;
		at += v / total;
		return { start, end: at };
	});
}
