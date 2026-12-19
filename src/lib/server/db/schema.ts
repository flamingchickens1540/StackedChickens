import { sqliteTable, text, integer, primaryKey } from 'drizzle-orm/sqlite-core';

export * from './auth-schema';

export const matches = sqliteTable(
	'matches',
	{
		matchKey: text().notNull(),
		teamKey: text().notNull(),
		autoConeSucceed: integer().notNull().default(0),
		autoConeFail: integer().notNull().default(0),
		teleConeSucceed: integer().notNull().default(0),
		teleConeFail: integer().notNull().default(0),
		driverRating: integer().notNull().default(0),
		notes: text().notNull().default('')
	},
	(t) => [primaryKey({ columns: [t.matchKey, t.teamKey] })]
);
