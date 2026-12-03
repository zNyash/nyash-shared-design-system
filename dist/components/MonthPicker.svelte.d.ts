export interface YearMonth {
    year: number;
    /** 1–12 */
    month: number;
}
type Props = {
    value?: YearMonth;
    /** Accessible name. */
    label: string;
    locale?: string;
    placeholder?: string;
    id?: string;
    class?: string;
};
declare const MonthPicker: import("svelte").Component<Props, {}, "value">;
type MonthPicker = ReturnType<typeof MonthPicker>;
export default MonthPicker;
