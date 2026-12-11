import { scoutQueue } from '$lib';
import { fail, redirect } from '@sveltejs/kit';

export const actions = {
    joinQueue: async ({request}) => {
        const data = request.formData();
        let userID = (await data).get("userID")
        if (!userID) return fail(400, {message: "missing userID"})
        scoutQueue.push(userID.toString());
        redirect(303, "/queue");
    },
}
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const user = locals.user;
	return { user };
};
