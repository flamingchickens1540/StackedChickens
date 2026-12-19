<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import { refreshAll } from '$app/navigation';

	let { data } = $props();
	let scoutQueue = $derived(data.scoutQueue);
	let matchKey = $derived(data.currentMatchKey);

	type Robot = { teamKey: string; color: 'blue' | 'red' };
	type Match = [Robot, Robot, Robot, Robot, Robot, Robot];

	const emptyMatch: () => Match = () => [
		{ teamKey: '', color: 'red' },
		{ teamKey: '', color: 'red' },
		{ teamKey: '', color: 'red' },
		{ teamKey: '', color: 'blue' },
		{ teamKey: '', color: 'blue' },
		{ teamKey: '', color: 'blue' }
	];

	let currentMatch: Match = $state(emptyMatch());
	let nextMatch: Match = $state(emptyMatch());

	const queueMatch: SubmitFunction = ({ cancel }) => {
		if (!nextMatch.every((robot) => robot.teamKey !== '')) {
			alert('Make sure all robots are filled in.');
			cancel();
			return;
		}
		return async ({ result, update }) => {
			if (result.type === 'success') {
				currentMatch = nextMatch;
				nextMatch = emptyMatch();
			}
			await update({ reset: false });
		};
	};

	function clearRobots() {
		nextMatch = emptyMatch();
	}

	$effect(() => {
		const id = setInterval(() => refreshAll(), 500);
		return () => clearInterval(id);
	});
</script>

<div class="grid grid-cols-4 gap-2 p-2">
	<!-- next match + current match -->
	<div class="col-span-2">
		<div class="mb-2 grid grid-cols-3 gap-2 text-sm">
			<button class="simple rounded bg-gunmetal p-2" onclick={clearRobots}>Clear Robots</button>
			<input
				type="text"
				class="col-span-1 rounded bg-gunmetal p-2"
				placeholder="Match Key"
				bind:value={matchKey}
			/>
			<form action="?/queueMatch" method="POST" use:enhance={queueMatch}>
				<input type="hidden" name="robots" value={nextMatch} />
				<input type="hidden" name="key" value={matchKey} />
				<button class="simple rounded bg-gunmetal p-2">Queue Match</button>
			</form>
		</div>

		<div class="rounded bg-gunmetal p-3 text-center">
			<span>Next Match</span>
			<div class="mt-3 grid grid-cols-3 grid-rows-2 gap-2">
				{#each nextMatch as { color }, i (i)}
					<input
						bind:value={nextMatch[i].teamKey}
						class="rounded p-3 {color == 'red' ? 'bg-imperial-red' : 'bg-steel-blue'}"
						placeholder={color + ' ' + ((i % 3) + 1)}
					/>
				{/each}
			</div>
		</div>

		<div class="mt-2 rounded bg-gunmetal p-3 text-center">
			<span>Current Match</span>
			<div class="mt-3 grid grid-cols-3 grid-rows-2 gap-2">
				{#each currentMatch as { teamKey, color }, i (i)}
					<div class="rounded bg-eerie-black p-3">
						<span class={color == 'red' ? 'text-imperial-red' : 'text-steel-blue'}>
							{teamKey == '' ? '-' : teamKey}
						</span>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<!-- scout queue -->
	<div class="col-span-1 rounded bg-gunmetal p-3 text-center">
		Scout Queue: {scoutQueue.length}
		<div class="mt-2 rounded bg-eerie-black">
			{#each scoutQueue as scout, i (scout.id)}
				<div class="p-1 {i == 0 ? '' : 'border-t'} border-white/25">
					<form action="?/removeScout" method="post">
						<input type="hidden" name="userID" value={scout.id} />
						<button class="simple decoration-2 hover:scale-100 hover:line-through hover:opacity-50">
							{scout.name}
						</button>
					</form>
				</div>
			{/each}
		</div>
	</div>
</div>
