import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<main className="min-h-dvh bg-stone-50 px-5 py-12 text-stone-900 sm:py-24">
			<div className="mx-auto max-w-xl">
				<h1 className="flex items-center gap-3 text-3xl font-semibold tracking-tight">
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.7"
						strokeLinejoin="round"
						className="size-11 rounded-xl bg-teal-800 p-2 text-white"
					>
						<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
					</svg>
					yondemite
				</h1>
				<p className="mt-5 leading-7 text-stone-600">
					読んで感じたこと、試してみたいことを、自分の言葉で残そう。
				</p>
				<Link
					to="/todos"
					className="group mt-10 flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-5 font-medium shadow-sm transition-colors hover:border-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
				>
					Todo 一覧
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="size-9 rounded-full bg-teal-50 p-2 text-teal-800 transition-colors group-hover:bg-teal-800 group-hover:text-white"
					>
						<path d="M5 12h14m-6-6 6 6-6 6" />
					</svg>
				</Link>
			</div>
		</main>
	);
}
