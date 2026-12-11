<script lang=ts>
    let { stage = $bindable(), teamInfo } = $props()
    console.log(teamInfo.teamKey)
</script>

<div class="grid grid-rows-6 p-3 gap-3 flex-grow-2">
    <center class="row-span-5 flex flex-col place-content-center">
        <h2 class="text-3xl text-white/50 mt-2">Now scouting:</h2>
        <h1 class="text-6xl {teamInfo.color == "red" ? "text-imperial-red" : "text-steel-blue"} font-bold">{teamInfo.teamKey}</h1>
    </center>
    <button class="bg-gunmetal rounded text-2xl p-3 align-self-stretch" onclick={() => stage++}>
        Next
    </button>
</div>