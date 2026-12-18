import { scoutMatch } from '$lib/server/db/index.js';
import { redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { scoutQueue } from '$lib';

export const load: PageServerLoad = ({ locals }) => {
	const user = locals.user;
	if (!user || !scoutQueue.some((s) => s.id === user.id)) return redirect(303, '/');
	const data = scoutQueue.find((s) => s.id === user.id);
	if (!data?.robot) return redirect(303, '/matchscout');
	return { teamKey: data.robot.teamKey, color: data.robot.color };
};

export const actions = {
	scoutMatch: async ({ request }) => {
		const data = JSON.parse((await request.formData()).get('data') as string);
		scoutMatch(data);
		redirect(303, '/');
	}
} satisfies Actions;
