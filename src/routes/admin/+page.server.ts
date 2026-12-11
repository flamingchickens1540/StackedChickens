
import { scoutQueue } from "$lib";
import { fail } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ locals }) => {
	const user = locals.user;
	if (user.role !== 'admin') throw redirect(303, '/');
    let queue = ['scoutQueue'];
    console.log("pageserver: "+queue)
    let poop = 1;
    return { queue, poop }
}

export const actions = {
    removeScout: async ({request}) => {
        const userID = (await request.formData()).get("userID");
        if (!userID) return fail(400, "missing user ID");
        scoutQueue.splice(scoutQueue.findIndex(userID.toString), 1);
    }
}