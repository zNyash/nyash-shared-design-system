export interface DonutSegment {
    /** 0…1 around the ring */
    start: number;
    end: number;
}
/** Cumulative ring fractions. Negative values count as 0; a zero total gives no segments. */
export declare function donutSegments(values: number[]): DonutSegment[];
