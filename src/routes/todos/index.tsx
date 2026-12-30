import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useActionState } from "react";
import { TodoItem } from "#/routes/todos/-components/TodoItem";
import { createTodo, getTodos } from "#/routes/todos/-lib/todos.functions";
import { createTodoSchema } from "#/routes/todos/-lib/todos.schema";

export const Route = createFileRoute("/todos/")({
	component: RouteComponent,
	loader: () => getTodos(),
});

type CreateTodoState = {
	title: string;
	error: string | null;
};

const initialState: CreateTodoState = {
	title: "",
	error: null,
};

function RouteComponent() {
	const todos = Route.useLoaderData();
	const router = useRouter();
	const createTodoFn = useServerFn(createTodo);

	const [state, formAction, isPending] = useActionState(
		async (
			_previousState: CreateTodoState,
			formData: FormData,
		): Promise<CreateTodoState> => {
			const title = String(formData.get("title") ?? "");
			const result = createTodoSchema.safeParse({ title });

			if (!result.success) {
				return {
					title,
					error: result.error.issues[0]?.message ?? "入力内容が不正です",
				};
			}

			try {
				await createTodoFn({ data: result.data });
			} catch {
				return {
					title,
					error: "Todoの追加に失敗しました",
				};
			}

			await router.invalidate();

			return initialState;
		},
		initialState,
	);

	return (
		<main className="min-h-dvh bg-stone-50 px-5 py-12 text-stone-900 sm:py-24">
			<div className="mx-auto max-w-xl">
				<header className="mb-5 flex items-center gap-3">
					<h1 className="text-3xl font-semibold tracking-tight">Todo</h1>
					<span className="rounded-full bg-teal-100 px-2.5 py-1 text-sm font-medium text-teal-900">
						{todos.length} 件
					</span>
				</header>

				<form action={formAction} className="mb-6 space-y-2">
					<div className="flex gap-2">
						<input
							type="text"
							name="title"
							aria-label="Todoのタイトル"
							placeholder="やることを入力"
							defaultValue={state.title}
							required
							readOnly={isPending}
							aria-invalid={state.error !== null}
							aria-describedby={state.error ? "title-error" : undefined}
							className="min-w-0 flex-1 rounded-xl border border-stone-200 bg-white px-4 py-3 text-base outline-none placeholder:text-stone-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 sm:text-sm"
						/>
						<button
							type="submit"
							disabled={isPending}
							className="shrink-0 rounded-xl bg-teal-800 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-50"
						>
							{isPending ? "追加中..." : "追加"}
						</button>
					</div>
					{state.error && (
						<p id="title-error" role="alert" className="text-sm text-red-600">
							{state.error}
						</p>
					)}
				</form>

				<div className="rounded-2xl border border-stone-200 bg-white shadow-sm">
					<ul className="peer divide-y divide-stone-100 empty:hidden">
						{todos.map((todo) => (
							<TodoItem key={todo.id} todo={todo} />
						))}
					</ul>
					<div className="hidden flex-col items-center gap-4 py-14 peer-empty:flex">
						<svg
							aria-hidden="true"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.6"
							strokeLinecap="round"
							strokeLinejoin="round"
							className="size-12 rounded-full bg-teal-50 p-3 text-teal-700"
						>
							<path d="m3 6 1.5 1.5L7.5 4M11 6h10M3 13l1.5 1.5L7.5 11M11 13h10M4 20h17" />
						</svg>
						<p className="text-sm text-stone-600">Todo はまだありません</p>
					</div>
				</div>
			</div>
		</main>
	);
}
