import type { HTMLAttributes } from 'svelte/elements';
import type { Tone } from '../tone';
type Props = HTMLAttributes<HTMLDivElement> & {
    label: string;
    value: string;
    size?: 'lg' | 'sm';
    progress?: number;
    progressTone?: Tone;
    caption?: string;
    ring?: boolean;
    class?: string;
};
declare const StatTile: import("svelte").Component<Props, {}, "">;
type StatTile = ReturnType<typeof StatTile>;
export default StatTile;
