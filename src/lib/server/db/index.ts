import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';
import { env } from '$env/dynamic/private';
import { eq } from 'drizzle-orm';

if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

const client = new Database(env.DATABASE_URL);

export const db = drizzle(client, { schema });

export async function scoutMatch(data: {teamKey: string, autoConeSucceed: number, autoConeFail: number, teleConeSucceed: number, teleConeFail: number, notes: string}) {
    const res = (await db.select().from(schema.robots).where(eq(schema.robots.teamKey, data.teamKey)))[0]
    res.autoConeFail += data.autoConeFail
    res.autoConeSucceed += data.autoConeSucceed
    res.teleConeFail += data.teleConeFail
    res.teleConeSucceed += data.teleConeSucceed
    let notes = JSON.parse(res.notes as string)
    notes.push(data.notes)
    res.notes = JSON.stringify(notes)
    await db.update(schema.robots).set(res).where(eq(schema.robots.teamKey, data.teamKey))
}