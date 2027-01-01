import z from "zod";

const userIdSchema = z
	.string()
	.regex(/^[1-9][0-9]*$/)
	.transform(Number)
	.pipe(z.int().positive())
	.brand<"UserId">();

export type UserId = z.infer<typeof userIdSchema>;

export function parseUserId(value: string): UserId {
	return userIdSchema.parse(value);
}
