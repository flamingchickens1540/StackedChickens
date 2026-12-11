<script lang="ts">
	import { authClient } from '$lib/auth-client.js';

	const { data } = $props();
	const user = $derived(data.user);
</script>

<div class="flex h-screen w-screen flex-col items-center justify-center gap-2 p-4">
	{#if !user}
		<button
			class="h-fit w-full p-4 text-3xl font-bold"
			onclick={() => authClient.signIn.social({ provider: 'central', callbackURL: '/' })}
			>Sign In</button
		>
	{:else}
		<button class="h-fit w-full p-4 text-3xl font-bold">Match Scout</button>
		<!-- join queue on click -->
		<!-- other buttons -->
	{/if}
</div>
