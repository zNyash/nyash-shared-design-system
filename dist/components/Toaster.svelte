<script lang="ts">
	import { Toaster } from 'svelte-sonner';
</script>

<Toaster
	theme="dark"
	position="bottom-right"
	toastOptions={{
		unstyled: true,
		classes: {
			toast:
				'flex w-full cursor-default items-start gap-2 rounded-container bg-layer-2 p-3 text-body text-text shadow-float select-none',
			title: 'text-body-strong',
			description: 'text-caption text-muted',
			actionButton: 'rounded-control bg-accent px-2.5 py-[5px] text-body font-semibold text-on-accent',
			cancelButton: 'rounded-control bg-layer-3 px-2.5 py-[5px] text-body'
		}
	}}
/>
