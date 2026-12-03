import type { Snippet } from 'svelte';
type Props = {
    label?: string;
    class?: string;
    children: Snippet;
};
declare const ListGroup: import("svelte").Component<Props, {}, "">;
type ListGroup = ReturnType<typeof ListGroup>;
export default ListGroup;
