import type { HTMLInputAttributes } from 'svelte/elements';
type Props = Omit<HTMLInputAttributes, 'class' | 'value' | 'type'> & {
    /** Value in cents (R$ 1.240,50 → 124050). */
    value?: number;
    /** e.g. 'pt-BR' */
    locale: string;
    /** e.g. 'BRL' */
    currency: string;
    /** Accessible name when no Field label points at it. */
    label?: string;
    invalid?: boolean;
    class?: string;
};
declare const CurrencyInput: import("svelte").Component<Props, {}, "value">;
type CurrencyInput = ReturnType<typeof CurrencyInput>;
export default CurrencyInput;
