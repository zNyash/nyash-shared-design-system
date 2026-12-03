import { type ThemeStore } from '../theme/store.svelte';
type Props = {
    theme: ThemeStore;
    class?: string;
};
declare const ThemeSettings: import("svelte").Component<Props, {}, "">;
type ThemeSettings = ReturnType<typeof ThemeSettings>;
export default ThemeSettings;
