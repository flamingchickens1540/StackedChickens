<script lang=ts>
    let userID = "scout";
    let inQueue: boolean = false;
</script>

<form method="post" action="?/joinQueue">
    <input type="hidden" value={userID} name="userID">
    <button>Match scout</button>
</form>