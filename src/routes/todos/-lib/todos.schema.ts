import z from "zod";

export const createTodoSchema = z.object({
	title: z.string().trim().min(1, "タイトルを入力してください"),
});

export const updateTodoSchema = z.object({
	id: z.number().int().positive(),
	completed: z.boolean(),
});

export const deleteTodoSchema = z.object({
	id: z.number().int().positive(),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
export type DeleteTodoInput = z.infer<typeof deleteTodoSchema>;
