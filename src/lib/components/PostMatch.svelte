<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Rating from './Rating.svelte';
	import TextArea from './TextArea.svelte';

	let { data = $bindable() } = $props();

	async function submit() {
		const res = await fetch('/api/submit', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(data)
		});
		if (res.ok) goto(resolve('/'));
	}
</script>

<div class="px-3">
	<Rating label="Driver Skill" bind:val={data.driverRating} />
	<TextArea label="Notes" bind:content={data.notes} />

	<center>
		<button class="simple mt-3 rounded bg-gunmetal p-3 text-xl" onclick={submit}> Submit </button>
	</center>
</div>
