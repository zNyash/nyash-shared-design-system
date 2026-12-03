import { Popover } from 'bits-ui';
import type { Snippet } from 'svelte';
type Props = {
    open?: boolean;
    /** `click` toggles on click (fades); `hover` opens on hover/focus (rises into place). */
    mode?: 'click' | 'hover';
    /** Render the trigger and spread `props` on it. */
    trigger: Snippet<[Record<string, unknown>]>;
    children: Snippet;
    align?: 'start' | 'center' | 'end';
    class?: string;
};
declare const Popover: import("svelte").Component<Props, {}, "open">;
type Popover = ReturnType<typeof Popover>;
export default Popover;
