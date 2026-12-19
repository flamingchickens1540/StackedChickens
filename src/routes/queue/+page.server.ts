import { scoutQueue } from '$lib';
import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const user = locals.user;
	if (!user || !scoutQueue.some((s) => s.id === user.id)) redirect(303, '/');
	if (scoutQueue.find((s) => s.id === user.id)?.robot) redirect(303, '/matchscout');
	return { inQueue: true };
};

export const actions = {
	leaveQueue: async ({ locals }) => {
		const user = locals.user;
		if (!user) return fail(401, { message: 'not signed in' });
		const idx = scoutQueue.findIndex((s) => s.id === user.id);
		if (idx !== -1) scoutQueue.splice(idx, 1);
		redirect(303, '/');
	}
} satisfies Actions;
