import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { scoutQueue } from '$lib';

export const load: PageServerLoad = ({ locals }) => {
	const user = locals.user;
	if (!user || !scoutQueue.some((s) => s.id === user.id)) return redirect(303, '/');
	const data = scoutQueue.find((s) => s.id === user.id);
	if (!data?.robot) return redirect(303, '/queue');
	return { teamKey: data.robot.teamKey, color: data.robot.color };
};
