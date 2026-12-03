type Props = {
    value?: number;
    min?: number;
    max?: number;
    label: string;
    id?: string;
    class?: string;
};
declare const NumberInput: import("svelte").Component<Props, {}, "value">;
type NumberInput = ReturnType<typeof NumberInput>;
export default NumberInput;
