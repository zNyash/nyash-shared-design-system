import type { Component, Snippet } from 'svelte';
import { type Tone } from '../tone';
type Props = {
    title: string;
    /** Secondary bit shown muted after the title, on the same line (e.g. the place). */
    titleNote?: string;
    caption?: string;
    amount?: string;
    /** A string shows its first letter; a component is a Lucide icon. */
    icon?: string | Component<any>;
    tone?: Tone;
    href?: string;
    onclick?: () => void;
    /** Opt-in ring for special cases. Off by default. */
    ring?: boolean;
    trailing?: Snippet;
    class?: string;
    [key: `data-${string}`]: unknown;
};
declare const ListRow: Component<Props, {}, "">;
type ListRow = ReturnType<typeof ListRow>;
export default ListRow;
