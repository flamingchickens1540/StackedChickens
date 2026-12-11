<script lang=ts>
    let userID = "scout";
</script>

<div class="h-dvh w-full flex flex-col place-content-center text-center p-3">
    <h1 class="text-6xl">In Queue</h1>
    <form action="?/leaveQueue" method="post">
        <input type="hidden" value={userID} name="userID">
        <button class="bg-gunmetal p-2 mt-4 text-4xl">
            Leave Queue
        </button>
    </form>
</div>