import type { Snippet } from 'svelte';
type Props = {
    title: string;
    actions?: Snippet;
    class?: string;
};
declare const PageHeader: import("svelte").Component<Props, {}, "">;
type PageHeader = ReturnType<typeof PageHeader>;
export default PageHeader;
