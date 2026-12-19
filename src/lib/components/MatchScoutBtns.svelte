<script lang="ts">
	let {
		stageName,
		data = $bindable(),
		actions = $bindable()
	}: { stageName: string; data: any; actions: any } = $props();

	function editData(action: string) {
		data[action]++;
		actions[actions.length] = action;
	}

	function undoData() {
		const last = actions.pop();
		if (last) data[last]--;
	}
</script>

<div class="flex grow flex-col">
	<div class="flex justify-between px-3 text-xl">
		<span>{stageName} successes: {data[stageName + 'ConeSucceed']}</span>
		<span>{stageName} fails: {data[stageName + 'ConeFail']}</span>
	</div>

	<div class="grid-wrap mt-1 grid h-full flex-grow-1 grid-rows-5 content-stretch gap-3 p-3 pt-0">
		<button
			class="{stageName != 'auto'
				? 'bg-eminence'
				: 'bg-steel-blue'} row-span-2 rounded text-4xl font-bold active:bg-white"
			onclick={() => editData(stageName + 'ConeSucceed')}>Cone Succeed</button
		>
		<button
			class="{stageName != 'auto'
				? 'bg-eminence'
				: 'bg-steel-blue'} row-span-2 rounded text-4xl font-bold active:bg-white"
			onclick={() => editData(stageName + 'ConeFail')}>Cone Fail</button
		>
		<button
			class="row-span-1 rounded bg-gunmetal p-2 text-xl text-white/75 {actions.length == 0
				? 'opacity-50'
				: ''}"
			onclick={undoData}
		>
			Undo last action:
			<p class="font-bold text-white">
				{actions.length == 0 ? 'None' : actions[actions.length - 1]}
			</p>
		</button>
	</div>
</div>
