import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import { type Tone } from '../tone';
type Props = HTMLAttributes<HTMLSpanElement> & {
    tone?: Tone;
    class?: string;
    children: Snippet;
};
declare const Badge: import("svelte").Component<Props, {}, "">;
type Badge = ReturnType<typeof Badge>;
export default Badge;
