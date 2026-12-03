import type { Component } from 'svelte';
export interface NavItem {
    href: string;
    label: string;
    icon: Component<any>;
    /** Secondary items sit under a divider on desktop and are left out of the phone tab bar. */
    group?: 'primary' | 'secondary';
}
import type { Snippet } from 'svelte';
type Props = {
    brand: string;
    nav: NavItem[];
    /** href of the current page. */
    current: string;
    newLabel?: string;
    onNew: () => void;
    /** Pinned to the bottom of the desktop sidebar (e.g. "closes in 8 days"). */
    sidebarFooter?: Snippet;
    children: Snippet;
};
declare const AppShell: Component<Props, {}, "">;
type AppShell = ReturnType<typeof AppShell>;
export default AppShell;
