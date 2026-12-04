import { Select } from 'bits-ui';
export interface SelectItem {
    value: string;
    label: string;
}
type Props = {
    value?: string;
    items: SelectItem[];
    placeholder?: string;
    /** Accessible name. */
    label: string;
    id?: string;
    class?: string;
};
declare const Select: import("svelte").Component<Props, {}, "value">;
type Select = ReturnType<typeof Select>;
export default Select;
