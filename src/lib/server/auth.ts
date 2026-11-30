import { betterAuth } from 'better-auth';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { ORIGIN } from '$env/static/private';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './db';

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: 'sqlite'
	}),
	baseURL: ORIGIN,
	plugins: [sveltekitCookies(getRequestEvent)] // make sure this is the last plugin in the array
});
