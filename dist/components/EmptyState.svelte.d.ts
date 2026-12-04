import type { Component, Snippet } from 'svelte';
type Props = {
    icon?: Component<any>;
    title: string;
    caption?: string;
    action?: Snippet;
    class?: string;
};
declare const EmptyState: Component<Props, {}, "">;
type EmptyState = ReturnType<typeof EmptyState>;
export default EmptyState;
