import { CLIENT_ID, CLIENT_SECRET, PROVIDER_URL } from '$env/static/private';

const AUTH = PROVIDER_URL.replace(/\/+$/, '');
let token: { value: string; exp: number } | null = null;

async function getToken(): Promise<string> {
	if (token && Date.now() < token.exp - 30_000) return token.value;

	const res = await fetch(`${AUTH}/api/auth/oauth2/token`, {
		method: 'POST',
		headers: { 'content-type': 'application/x-www-form-urlencoded' },
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
			scope: 'api',
			resource: `${AUTH}/api`
		})
	});
	if (!res.ok) throw new Error(`token request failed: ${res.status} ${await res.text()}`);

	const t = await res.json();
	token = { value: t.access_token, exp: Date.now() + t.expires_in * 1000 };
	return token.value;
}

export async function api(path: string, init: RequestInit = {}) {
	const call = async () =>
		fetch(`${AUTH}/api${path}`, {
			...init,
			headers: { ...init.headers, authorization: `Bearer ${await getToken()}` }
		});

	let res = await call();
	if (res.status === 401) {
		token = null; // expired: fetch a fresh token once
		res = await call();
	}
	return res;
}
