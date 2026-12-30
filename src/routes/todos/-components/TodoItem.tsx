import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useOptimistic, useState, useTransition } from "react";
import {
	deleteTodo,
	type getTodos,
	updateTodo,
} from "#/routes/todos/-lib/todos.functions";

type Todo = Awaited<ReturnType<typeof getTodos>>[number];
type TodoItemProps = {
	todo: Todo;
};

export function TodoItem({ todo }: TodoItemProps) {
	const router = useRouter();
	const updateTodoFn = useServerFn(updateTodo);
	const deleteTodoFn = useServerFn(deleteTodo);

	const [isPending, startTransition] = useTransition();
	const [optimisticCompleted, setOptimisticCompleted] = useOptimistic(
		todo.completed,
	);
	const [error, setError] = useState<string | null>(null);

	function handleChange(completed: boolean) {
		setError(null);

		startTransition(async () => {
			setOptimisticCompleted(completed);

			try {
				await updateTodoFn({
					data: {
						id: todo.id,
						completed,
					},
				});
			} catch {
				setError("Todoの更新に失敗しました");

				return;
			}

			await router.invalidate();
		});
	}

	function handleDelete() {
		setError(null);

		startTransition(async () => {
			try {
				await deleteTodoFn({ data: { id: todo.id } });
			} catch {
				setError("Todoの削除に失敗しました");
				return;
			}

			await router.invalidate();
		});
	}

	return (
		<li className="grid grid-cols-[1fr_auto] items-center gap-x-3 px-5 py-2">
			<label className="flex min-w-0 cursor-pointer items-start gap-3 py-2 has-disabled:cursor-wait">
				<input
					type="checkbox"
					checked={optimisticCompleted}
					disabled={isPending}
					onChange={(event) => handleChange(event.target.checked)}
					className="peer mt-1 size-4 shrink-0 cursor-pointer accent-teal-700 disabled:cursor-wait"
				/>
				<span className="wrap-anywhere leading-6 peer-checked:text-stone-500 peer-checked:line-through">
					{todo.title}
				</span>
			</label>
			<button
				type="button"
				aria-label={`「${todo.title}」を削除`}
				disabled={isPending}
				onClick={handleDelete}
				className="cursor-pointer rounded-lg px-3 py-2.5 text-sm text-stone-600 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-red-700 disabled:cursor-wait disabled:opacity-50"
			>
				削除
			</button>
			{error && (
				<p role="alert" className="col-span-2 pb-2 text-sm text-red-600">
					{error}
				</p>
			)}
		</li>
	);
}
