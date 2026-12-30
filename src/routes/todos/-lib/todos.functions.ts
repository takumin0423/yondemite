import { createServerFn } from "@tanstack/react-start";
import {
	createTodoSchema,
	deleteTodoSchema,
	updateTodoSchema,
} from "#/routes/todos/-lib/todos.schema";
import {
	deleteTodoById,
	findAllTodos,
	insertTodo,
	updateTodoCompleted,
} from "#/routes/todos/-lib/todos.server";

export const getTodos = createServerFn({ method: "GET" }).handler(async () => {
	return findAllTodos();
});

export const createTodo = createServerFn({ method: "POST" })
	.validator(createTodoSchema)
	.handler(async ({ data }) => {
		await insertTodo(data);
	});

export const updateTodo = createServerFn({ method: "POST" })
	.validator(updateTodoSchema)
	.handler(async ({ data }) => {
		await updateTodoCompleted(data);
	});

export const deleteTodo = createServerFn({ method: "POST" })
	.validator(deleteTodoSchema)
	.handler(async ({ data }) => {
		await deleteTodoById(data);
	});
