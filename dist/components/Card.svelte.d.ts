import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
type Props = HTMLAttributes<HTMLDivElement> & {
    /** Opt-in ring for special cases (e.g. a selectable card). Off by default. */
    ring?: boolean;
    padded?: boolean;
    class?: string;
    children?: Snippet;
};
declare const Card: import("svelte").Component<Props, {}, "">;
type Card = ReturnType<typeof Card>;
export default Card;
