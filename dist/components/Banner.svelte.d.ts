import type { Component, Snippet } from 'svelte';
import { type Tone } from '../tone';
type Props = {
    tone?: Tone;
    icon?: Component<any>;
    class?: string;
    children: Snippet;
};
declare const Banner: Component<Props, {}, "">;
type Banner = ReturnType<typeof Banner>;
export default Banner;
