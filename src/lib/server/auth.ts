import { betterAuth } from 'better-auth';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { ORIGIN, CLIENT_ID, CLIENT_SECRET, PROVIDER_URL } from '$env/static/private';
import { genericOAuth } from 'better-auth/plugins';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './db';

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: 'sqlite'
	}),
	baseURL: ORIGIN,
	plugins: [
		genericOAuth({
			config: [
				{
					providerId: 'provider',
					clientId: CLIENT_ID,
					clientSecret: CLIENT_SECRET,
					// PROVIDER_URL = provider's better-auth base, e.g. https://auth.example.com/api/auth
					discoveryUrl: `${PROVIDER_URL}/.well-known/openid-configuration`,
					scopes: ['openid', 'profile', 'email'],
					pkce: true
				}
			]
		}),
		sveltekitCookies(getRequestEvent)
	] // make sure this is the last plugin in the array
});
