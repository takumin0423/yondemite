import { integer } from "drizzle-orm/sqlite-core";

export const primaryId = () =>
	integer("id").primaryKey({ autoIncrement: true });
export const timestamps = () => ({
	createdAt: integer("created_at", { mode: "timestamp_ms" })
		.notNull()
		.$defaultFn(() => new Date()),
	updatedAt: integer("updated_at", { mode: "timestamp_ms" })
		.notNull()
		.$defaultFn(() => new Date())
		.$onUpdateFn(() => new Date()),
});
