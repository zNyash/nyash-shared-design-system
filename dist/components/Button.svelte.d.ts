import type { Component, Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import { type Tone } from '../tone';
type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'soft';
type Icon = Component<any>;
type Props = Omit<HTMLButtonAttributes & HTMLAnchorAttributes, 'class' | 'children'> & {
    variant?: Variant;
    /** Color for the `soft` variant. */
    tone?: Tone;
    icon?: Icon;
    iconRight?: Icon;
    /** Accessible name; required for icon-only buttons. */
    label?: string;
    iconOnly?: boolean;
    href?: string;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
};
declare const Button: Component<Props, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
