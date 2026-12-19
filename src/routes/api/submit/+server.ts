import { json, error, type RequestHandler } from '@sveltejs/kit';
import { scoutMatch } from '$lib/server/db/index.js';
import { scoutQueue } from '$lib';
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
	if (
		typeof body.driverRating !== 'number' ||
		!Number.isInteger(body.driverRating) ||
		body.driverRating < 1 ||
		body.driverRating > 5
	)
		error(400, 'driverRating must be an integer from 1 to 5');
	if (body.notes !== undefined && typeof body.notes !== 'string')
		error(400, 'notes must be a string');

	const idx = scoutQueue.findIndex((s) => s.id === locals.user!.id);
	const scout = scoutQueue[idx];
	if (!scout?.robot || !scout.matchKey) error(403, 'No robot assigned');
	if (body.teamKey !== scout.robot.teamKey) error(403, 'teamKey does not match your assigned robot');

	// leave the queue before awaiting so a double submit can't pass the checks twice
	scoutQueue.splice(idx, 1);
	try {
		await scoutMatch({
			teamKey: scout.robot.teamKey,
			matchKey: scout.matchKey,
			autoConeSucceed: body.autoConeSucceed as number,
			autoConeFail: body.autoConeFail as number,
			teleConeSucceed: body.teleConeSucceed as number,
			teleConeFail: body.teleConeFail as number,
			driverRating: body.driverRating as number,
			notes: (body.notes as string | undefined) ?? ''
		});
	} catch (e) {
		scoutQueue.splice(idx, 0, scout);
		if (e instanceof Error && 'code' in e && String(e.code).startsWith('SQLITE_CONSTRAINT'))
			error(409, 'This match/team was already scouted');
		console.error('scoutMatch failed', e);
		error(500, 'Failed to save match');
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
