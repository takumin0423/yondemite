import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<main className="grid min-h-dvh place-items-center bg-stone-50 px-5 py-16 text-center text-stone-900">
			<div>
				<div className="flex items-center justify-center gap-2.5 text-xl font-semibold tracking-tight text-teal-900">
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.7"
						strokeLinejoin="round"
						className="size-10 rounded-xl bg-teal-800 p-2 text-white"
					>
						<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
					</svg>
					yondemite
				</div>
				<h1 className="mt-8 text-[clamp(1.375rem,6.5vw,3rem)] font-bold leading-snug tracking-tight">
					読んだ、その先を残そう。
				</h1>
				<p className="mt-5 text-sm leading-loose text-stone-600 sm:text-base">
					心に残った一言や、試してみたいこと。
					<br />
					読んだ記事と一緒に、自分の言葉で。
				</p>
			</div>
		</main>
	);
}
