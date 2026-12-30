import { eq } from "drizzle-orm";
import { getDb } from "#/db/index.server";
import { todos } from "#/db/schema";
import type {
	CreateTodoInput,
	DeleteTodoInput,
	UpdateTodoInput,
} from "#/routes/todos/-lib/todos.schema";

export async function findAllTodos() {
	const db = getDb();

	return db.select().from(todos);
}

export async function insertTodo(input: CreateTodoInput) {
	const db = getDb();

	await db.insert(todos).values({
		title: input.title,
	});
}

export async function updateTodoCompleted(input: UpdateTodoInput) {
	const db = getDb();

	await db
		.update(todos)
		.set({
			completed: input.completed,
		})
		.where(eq(todos.id, input.id));
}

export async function deleteTodoById(input: DeleteTodoInput) {
	const db = getDb();

	await db.delete(todos).where(eq(todos.id, input.id));
}
