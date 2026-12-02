<script lang="ts">
	let { label } = $props();
</script>

<div class="mt-2 w-full p-3">
	<span class="text-imperial-red text-2xl">
		{label}
	</span>
	{@render children?.()}
</div>
