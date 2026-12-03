import type { Snippet } from 'svelte';
type Mode = 'bars' | 'donut';
type Props = {
    value?: Mode;
    label?: string;
    children: Snippet<[Mode]>;
    class?: string;
};
declare const ChartToggle: import("svelte").Component<Props, {}, "value">;
type ChartToggle = ReturnType<typeof ChartToggle>;
export default ChartToggle;
