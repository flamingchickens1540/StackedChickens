import { json, error, type RequestHandler } from '@sveltejs/kit';
import { scoutMatch } from '$lib/server/db/index.js';
import { currentMatchKey } from '$lib';
import { api } from '$lib/central_api';

const countFields = ['autoConeSucceed', 'autoConeFail', 'teleConeSucceed', 'teleConeFail'] as const;

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!locals.user) error(401, 'Unauthorized');

	const body = await request.json();

	if (typeof body?.teamKey !== 'string' || !body.teamKey) error(400, 'teamKey is required');
	for (const f of countFields) {
		const v = body[f];
		if (typeof v !== 'number' || !Number.isInteger(v) || v < 0)
			error(400, `${f} must be a non-negative integer`);
	}
	if (body.notes !== undefined && typeof body.notes !== 'string')
		error(400, 'notes must be a string');

	try {
		await scoutMatch({
			teamKey: body.teamKey,
			matchKey: currentMatchKey,
			autoConeSucceed: body.autoConeSucceed as number,
			autoConeFail: body.autoConeFail as number,
			teleConeSucceed: body.teleConeSucceed as number,
			teleConeFail: body.teleConeFail as number,
			notes: (body.notes as string | undefined) ?? ''
		});
	} catch {
		error(404, 'Robot not found');
	}

	await api('/updateCoins', {
		method: 'POST',
		body: JSON.stringify({
			userID: locals.user.id,
			coins: locals.user.coins + 10
		})
	});
	return json({ success: true });
};
