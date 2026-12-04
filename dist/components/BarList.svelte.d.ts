import { type Tone } from '../tone';
export interface BarItem {
    label: string;
    value: number;
    tone: Tone;
}
type Props = {
    items: BarItem[];
    format: (v: number) => string;
    class?: string;
};
declare const BarList: import("svelte").Component<Props, {}, "">;
type BarList = ReturnType<typeof BarList>;
export default BarList;
