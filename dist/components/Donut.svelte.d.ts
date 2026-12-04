import type { Snippet } from 'svelte';
import type { Tone } from '../tone';
export interface DonutItem {
    label: string;
    value: number;
    tone: Tone;
}
type Props = {
    items: DonutItem[];
    size?: number;
    thickness?: number;
    /** Content in the middle (e.g. the total). */
    center?: Snippet;
    class?: string;
};
declare const Donut: import("svelte").Component<Props, {}, "">;
type Donut = ReturnType<typeof Donut>;
export default Donut;
