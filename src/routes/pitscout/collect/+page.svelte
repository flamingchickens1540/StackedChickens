<script lang="ts">
	import LabeledSection from '$lib/components/LabeledSection.svelte';
	import RadioSection from '$lib/components/RadioGroup.svelte';
	import CheckSection from '$lib/components/CheckGroup.svelte';
	import TextArea from '$lib/components/TextArea.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let data = $state({
		teamKey: 1540,
		speed: '',
		drivetrain: '',
		weight: '',
		cog: '',
		extension: '',
		handoffs: '',
		canPickTipped: '',
		canPickUpright: '',
		drivePractice: '',
		timeSpent: '',
		notes: ''
	});

	function submit() {
		goto(resolve('/pitscout/teamlist'));
	}
</script>

<center>
	<h2 class="mt-2 text-2xl text-white/50">Pitscout</h2>
	<h1 class="text-5xl font-bold text-xanthous">{data.teamKey}</h1>
</center>

<LabeledSection label="Specs">
	<TextArea label="Speed" bind:content={data.speed}></TextArea>
	<RadioSection
		label="Drivetrain"
		options={['Swerve', 'Tank', 'Other']}
		bind:selection={data.drivetrain}
	></RadioSection>
	<TextArea label="Weight" bind:content={data.weight}></TextArea>
	<TextArea label="Center of Gravity" bind:content={data.cog}></TextArea>
</LabeledSection>

<LabeledSection label="Abilities">
	<TextArea label="Extension length" bind:content={data.extension}></TextArea>
	<TextArea label="Handoffs" bind:content={data.handoffs}></TextArea>
	<CheckSection
		label="Can pick up cones:"
		source={data}
		options={[
			{ label: 'Upright', key: 'canPickUpright' },
			{ label: 'Tipped', key: 'canPickTipped' }
		]}
	></CheckSection>
</LabeledSection>

<LabeledSection label="Misc.">
	<TextArea label="How much drive practice was had?" bind:content={data.drivePractice}></TextArea>
	<TextArea label="Time spent building/designing robot?" bind:content={data.timeSpent}></TextArea>
	<TextArea label="Other notes" bind:content={data.handoffs}></TextArea>
</LabeledSection>

<center>
	<button class="simple mb-3 rounded bg-gunmetal p-3 text-xl" onclick={submit}> Submit </button>
</center>
