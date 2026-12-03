import { type Tone } from '../tone';
type Props = {
    /** 0…1, clamped. */
    value: number;
    tone?: Tone;
    label?: string;
    class?: string;
};
declare const ProgressBar: import("svelte").Component<Props, {}, "">;
type ProgressBar = ReturnType<typeof ProgressBar>;
export default ProgressBar;
