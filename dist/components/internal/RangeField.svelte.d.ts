import type { Field } from '../../theme/engine';
type Props = {
    label: string;
    value: number;
    field: Field;
    /** How the value is shown next to the slider. */
    format?: (n: number) => string;
    onchange: (n: number) => void;
};
declare const RangeField: import("svelte").Component<Props, {}, "">;
type RangeField = ReturnType<typeof RangeField>;
export default RangeField;
