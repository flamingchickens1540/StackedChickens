<script>
	import { goto } from "$app/navigation";
	import Rating from "./Rating.svelte";
	import TextArea from "./TextArea.svelte";

    let { data = $bindable() } = $props()

    function submit() {
        goto('.')
    }

</script>

<div class="px-3">
    <Rating label="Driver Skill" bind:val={data.driverRating}/>
    <TextArea label="Notes" content={data.notes}/>

    <center>
        <button class="simple bg-gunmetal rounded p-3 mt-3 text-xl" onclick={submit}>
            Submit
        </button>
    </center>

</div>
