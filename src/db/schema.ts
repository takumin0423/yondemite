import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { primaryId, timestamps } from "#/db/columns";

export const todos = sqliteTable("todos", {
	id: primaryId(),
	title: text("title").notNull(),
	completed: integer("completed", { mode: "boolean" }).notNull().default(false),
	...timestamps(),
});
