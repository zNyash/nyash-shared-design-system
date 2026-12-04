export interface SegmentOption {
    value: string;
    label: string;
    disabled?: boolean;
}
type Props = {
    options: SegmentOption[];
    value?: string;
    /** Accessible name for the group. */
    label: string;
    class?: string;
};
declare const SegmentedToggle: import("svelte").Component<Props, {}, "value">;
type SegmentedToggle = ReturnType<typeof SegmentedToggle>;
export default SegmentedToggle;
