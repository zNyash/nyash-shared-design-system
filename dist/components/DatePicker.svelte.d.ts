import { type CalendarDate } from '@internationalized/date';
type Props = {
    value?: CalendarDate;
    /** Accessible name. */
    label: string;
    locale?: string;
    placeholder?: string;
    id?: string;
    class?: string;
};
declare const DatePicker: import("svelte").Component<Props, {}, "value">;
type DatePicker = ReturnType<typeof DatePicker>;
export default DatePicker;
