<script lang="ts">
	import { goto, refreshAll } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '$lib/auth-client.js';

	const { data } = $props();
	const user = $derived(data.user);
</script>

<div class="flex h-screen w-screen flex-col items-center justify-center gap-2 p-4">
	{#if !user}
		<button
			class="simple w-full rounded bg-gunmetal p-4 text-3xl font-bold"
			onclick={() => authClient.signIn.social({ provider: 'central', callbackURL: '/' })}
			>Sign In</button
		>
	{:else}
		<h1 class="w-full text-center text-4xl font-bold">Welcome {user.name}!</h1>
		<h1 class="w-full text-center text-2xl">You have {user.coins} scouting coins</h1>
		<form method="POST" action="?/joinQueue" class="w-full">
			<input type="hidden" name="userID" value={user.id} />
			<button class="simple h-fit w-full rounded bg-gunmetal p-4 text-3xl font-bold"
				>Match Scout</button
			>
		</form>
		<button
			class="simple h-fit w-full rounded bg-gunmetal p-4 text-3xl font-bold"
			onclick={() => goto(resolve('/pitscout/teamlist'))}>Pit Scout</button
		>
		<button
			class="simple h-fit w-full rounded border border-imperial-red bg-eerie-black p-4 text-3xl font-bold"
			onclick={async () => {
				await authClient.signOut();
				refreshAll();
			}}>Logout</button
		>
	{/if}
</div>
