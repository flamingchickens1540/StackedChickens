import { betterAuth } from 'better-auth';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import {
	ORIGIN,
	CLIENT_ID,
	CLIENT_SECRET,
	PROVIDER_URL,
	BETTER_AUTH_SECRET
} from '$env/static/private';
import { genericOAuth } from 'better-auth/plugins';
import { createAuthMiddleware, APIError } from 'better-auth/api';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './db';

const defaultRolePreferences = {
	doPits: false,
	doMedia: false,
	doJournalism: false,
	doStrategy: false,
	extraScouting: false
};

function parseRolePreferences(value: unknown) {
	if (value && typeof value === 'object') return value;
	if (typeof value === 'string') {
		try {
			return JSON.parse(value);
		} catch {
			// fall through to default
		}
	}
	return defaultRolePreferences;
}

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: 'sqlite'
	}),
	baseURL: ORIGIN,
	secret: BETTER_AUTH_SECRET,
	user: {
		fields: {
			name: 'displayName'
		},
		additionalFields: {
			firstName: { type: 'string', required: false },
			lastName: { type: 'string', required: false },
			coins: { type: 'number', defaultValue: 0 },
			phone: { type: 'string', required: false },
			attendingEvent: { type: 'boolean', defaultValue: false },
			scheduleRolePool: { type: 'string', defaultValue: 'None' },
			rolePreferences: { type: 'json' },
			arrivingTime: { type: 'string', required: false },
			leavingTime: { type: 'string', required: false },
			matchesScouted: { type: 'number', defaultValue: 0 },
			matchesScheduled: { type: 'number', defaultValue: 0, input: true },
			role: { type: 'string', defaultValue: 'user' }
		}
	},
	hooks: {
		before: createAuthMiddleware(async (ctx) => {
			if (ctx.path !== '/update-user') return;
			const locked = ['coins', 'role', 'scheduleRolePool', 'matchesScouted', 'matchesScheduled'];
			if (locked.some((k) => ctx.body && k in ctx.body))
				throw new APIError('BAD_REQUEST', { message: 'Field cannot be changed' });
		})
	},
	plugins: [
		genericOAuth({
			config: [
				{
					providerId: 'central',
					clientId: CLIENT_ID,
					clientSecret: CLIENT_SECRET,
					// PROVIDER_URL = provider's better-auth base, e.g. https://auth.example.com/api/auth
					discoveryUrl: `${PROVIDER_URL}/api/auth/.well-known/openid-configuration`,
					scopes: ['openid', 'profile', 'email'],
					pkce: true,
					disableProviderLogout: true,
					overrideUserInfo: true,
					mapProfileToUser: (profile) => {
						return {
							firstName: profile.firstName,
							lastName: profile.lastName,
							coins: profile.coins,
							phone: profile.phone,
							attendingEvent: profile.attendingEvent,
							scheduleRolePool: profile.scheduleRolePool,
							rolePreferences: parseRolePreferences(profile.rolePreferences),
							arrivingTime: profile.arrivingTime,
							leavingTime: profile.leavingTime,
							matchesScouted: profile.matchesScouted,
							matchesScheduled: profile.matchesScheduled,
							role: profile.role
						};
					}
				}
			]
		}),
		sveltekitCookies(getRequestEvent)
	] // make sure this is the last plugin in the array
});
