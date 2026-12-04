import type { Snippet } from 'svelte';
type Props = {
    label: string;
    hint?: string;
    error?: string;
    id?: string;
    class?: string;
    /** Render the control; give it the `id` so the label points at it. */
    children: Snippet<[{
        id: string;
    }]>;
};
declare const Field: import("svelte").Component<Props, {}, "">;
type Field = ReturnType<typeof Field>;
export default Field;
