<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { ClipboardList } from 'lucide-svelte';
	import { ArrowBigLeft } from 'lucide-svelte';

	let teamEvents: { teamKey: number; completed: boolean }[] = [
		{ teamKey: 1540, completed: true },
		{ teamKey: 1541, completed: false }
	];
</script>

<div class="flex items-center justify-between px-3">
	<button onclick={() => goto(resolve('/'))}>
		<ArrowBigLeft />
	</button>
	<div class="flex flex-col pb-3 text-center">
		<h2 class="mt-2 text-2xl text-white/50">Pitscout</h2>
		<h1 class="text-5xl font-bold text-xanthous">Teams</h1>
	</div>
	<div></div>
</div>

<div class="p-3">
	<div class="rounded bg-gunmetal text-2xl">
		{#each teamEvents as teamEvent, i (teamEvent.teamKey)}
			<button
				class="flex w-full items-center justify-between p-3 {teamEvent.completed
					? ''
					: 'text-xanthous'} {i > 0 ? 'border-t border-white/50' : ''}"
				onclick={() => goto(resolve(`/pitscout/collect?teamKey=${teamEvent.teamKey}`))}
			>
				{teamEvent.teamKey}
				<ClipboardList color={teamEvent.completed ? '#fff' : '#f6b14b'} />
			</button>
		{/each}
	</div>
</div>
