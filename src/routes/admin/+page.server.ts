import { currentMatchKey, scoutQueue, updateMatchKey, updateQueue, type QueuedScout } from '$lib';
import { fail, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ locals }) => {
	const user = locals.user;
	if (user?.role !== 'admin') throw redirect(303, '/');
	return { scoutQueue, currentMatchKey };
};

export const actions = {
	removeScout: async ({ request }) => {
		const userID = (await request.formData()).get('userID');
		if (!userID) return fail(400, 'missing user ID');
		const idx = scoutQueue.findIndex((s) => s.id === userID.toString());
		if (idx !== -1) scoutQueue.splice(idx, 1);
	},
	queueMatch: async ({ request }) => {
		const form = await request.formData();
		const robotsRaw = form.get('robots');
		const newKey = form.get('key');
		if (typeof robotsRaw !== 'string') return fail(400, { message: 'missing robots' });
		else if (typeof newKey !== 'string') return fail(400, { message: 'missing key' });
		updateMatchKey(newKey);
		let robots: unknown;
		try {
			robots = JSON.parse(robotsRaw);
		} catch {
			return fail(400, { message: 'invalid robots JSON' });
		}
		if (!Array.isArray(robots)) return fail(400, { message: 'robots must be an array' });
		const newQueue = [...scoutQueue];
		// shuffle newQueue so it's random
		for (let i = newQueue.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[newQueue[i], newQueue[j]] = [newQueue[j], newQueue[i]];
		}
		robots.slice(0, newQueue.length).forEach((r: QueuedScout['robot'], i: number) => {
			newQueue[i].robot = r;
			newQueue[i].matchKey = newKey;
		});
		updateQueue(newQueue);
	}
} satisfies Actions;
