<script lang="ts">
	import MatchScoutBtns from '$lib/components/MatchScoutBtns.svelte';
	import PostMatch from '$lib/components/PostMatch.svelte';
	import PreMatch from '$lib/components/PreMatch.svelte';
	import { ArrowBigLeft, ArrowBigRight } from 'lucide-svelte';

	let stage: number = $state(0);
	let stageNames: string[] = ['Prematch', 'Auto', 'Tele', 'Postmatch'];

	let autoActions: string[] = $state([]);
	let teleActions: string[] = $state([]);

	let { data: teamInfo } = $props();

	let data = $state({
		teamKey: teamInfo.teamKey,
		autoConeSucceed: 0,
		autoConeFail: 0,
		teleConeSucceed: 0,
		teleConeFail: 0,
		driverRating: 0,
		notes: ''
	});
</script>

<div class="flex h-screen flex-col">
	<div class="flex items-center justify-between px-3">
		<button
			onclick={stage > 0 ? () => stage-- : () => {}}
			class={stage > 0 ? 'opacity-50 active:opacity-100' : 'opacity-0'}
		>
			<ArrowBigLeft />
		</button>
		<div class="flex flex-col pb-3 text-center">
			<h2 class="mt-2 text-2xl text-white/50">{stageNames[stage]}</h2>
			<h1
				class="text-5xl font-bold {teamInfo.color == 'red'
					? 'text-imperial-red'
					: 'text-steel-blue'}"
			>
				{data.teamKey}
			</h1>
		</div>
		<button
			onclick={stage < 3 ? () => stage++ : () => {}}
			class={stage < 3 ? 'opacity-50 active:opacity-100' : 'opacity-0'}
		>
			<ArrowBigRight />
		</button>
	</div>
	{#if stage == 0}
		<PreMatch bind:stage {teamInfo} />
	{:else if stage == 1}
		<MatchScoutBtns bind:data stageName="auto" bind:actions={autoActions} />
	{:else if stage == 2}
		<MatchScoutBtns bind:data stageName="tele" bind:actions={teleActions} />
	{:else if stage == 3}
		<PostMatch bind:data />
	{/if}
</div>
