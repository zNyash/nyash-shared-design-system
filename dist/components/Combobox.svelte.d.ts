type Props = {
    /** Free text: whatever is typed is the value. */
    value?: string;
    suggestions: string[];
    /** Accessible name. */
    label: string;
    placeholder?: string;
    max?: number;
    id?: string;
    class?: string;
};
declare const Combobox: import("svelte").Component<Props, {}, "value">;
type Combobox = ReturnType<typeof Combobox>;
export default Combobox;
