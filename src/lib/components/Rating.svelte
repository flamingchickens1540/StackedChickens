<script lang=ts>
	import { Star, StarIcon, StarOff } from "lucide-svelte";

    let { label, val = $bindable() } = $props()
</script>

<div class="mt-3 w-full bg-gunmetal rounded">
    <div class="text-xl border-b-1 border-white/50 p-2">
        {label}
    </div>

    <div class="p-2 flex justify-evenly">
        {#each [1, 2, 3, 4, 5] as i}
            <button onclick={() => val = i}>
                <Star size={32} color="#f6b14b" fill={i <= val ? "#f6b14b" : "transparent"}/>
            </button>
        {/each}
    </div>
</div>