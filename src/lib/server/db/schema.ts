import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export * from './auth-schema';

export const robots = sqliteTable('robots', {
	number: text().primaryKey(),
	name: text().notNull(),
	type: integer(),
	card: integer(),
	RP: integer()
});
