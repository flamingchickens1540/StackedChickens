import { error, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) redirect(303, '/');
};

export const actions: Actions = {
	default: async ({ request }) => {
		const res = await auth.api.signInSocial({
			body: { provider: 'provider', callbackURL: '/' },
			headers: request.headers
		});
		if (!res.url) error(500, "Sign-in unavailable");
		redirect(303, res.url);
	}
};
