import { scoutQueue } from "$lib";
import { fail, redirect } from "@sveltejs/kit";

export const actions = {
    leaveQueue: async ({request}) => {
        const data = request.formData();
        const userID = (await data).get("userID");
        if (!userID) return fail(400, "missing userID");
        scoutQueue.splice(scoutQueue.findIndex(item => item == userID.toString()), 1);
        redirect(303, "./");
    }
}