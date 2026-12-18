<script lang="ts">
	import { onMount } from 'svelte';
	import { invalidateAll } from '$app/navigation';

	onMount(() => {
		const interval = setInterval(() => invalidateAll(), 1000);
		return () => clearInterval(interval);
	});
</script>

<div class="flex h-dvh w-full flex-col place-content-center p-3 text-center">
	<h1 class="text-6xl">In Queue</h1>
	<form action="?/leaveQueue" method="post">
		<button class="mt-4 bg-gunmetal p-2 text-4xl"> Leave Queue </button>
	</form>
</div>
