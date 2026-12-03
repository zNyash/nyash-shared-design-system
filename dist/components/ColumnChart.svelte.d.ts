export interface ColumnItem {
    label: string;
    value: number;
}
type Props = {
    items: ColumnItem[];
    /** Index drawn in the accent (e.g. the current statement). */
    highlight?: number;
    height?: number;
    format?: (v: number) => string;
    class?: string;
};
declare const ColumnChart: import("svelte").Component<Props, {}, "">;
type ColumnChart = ReturnType<typeof ColumnChart>;
export default ColumnChart;
