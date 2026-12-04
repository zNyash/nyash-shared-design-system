import type { Component } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
type Props = Omit<HTMLInputAttributes, 'class' | 'value'> & {
    value?: string;
    icon?: Component<any>;
    /** Shows a danger ring at rest. */
    invalid?: boolean;
    class?: string;
};
declare const Input: Component<Props, {}, "value">;
type Input = ReturnType<typeof Input>;
export default Input;
