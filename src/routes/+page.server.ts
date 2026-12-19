import { scoutQueue } from '$lib';
import { fail, redirect, type Actions } from '@sveltejs/kit';

import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const user = locals.user;
	return { user };
};

export const actions = {
	joinQueue: async ({ locals }) => {
		const user = locals.user;
		if (!user) return fail(401, { message: 'not signed in' });
		if (!scoutQueue.some((s) => s.id === user.id))
			scoutQueue.push({ id: user.id, name: user.name, robot: null, matchKey: null });
		redirect(303, '/queue');
	}
} satisfies Actions;
