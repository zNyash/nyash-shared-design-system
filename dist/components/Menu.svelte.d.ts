import type { Component, Snippet } from 'svelte';
export interface MenuItem {
    label: string;
    icon?: Component<any>;
    tone?: 'danger';
    onSelect: () => void;
}
type Props = {
    trigger: Snippet<[Record<string, unknown>]>;
    items: MenuItem[];
    align?: 'start' | 'center' | 'end';
};
declare const Menu: Component<Props, {}, "">;
type Menu = ReturnType<typeof Menu>;
export default Menu;
