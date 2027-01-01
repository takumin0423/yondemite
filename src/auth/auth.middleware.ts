import { createMiddleware } from "@tanstack/react-start";
import { getCurrentUserId } from "#/auth/session.server";

export const authMiddleware = createMiddleware({
	type: "function",
}).server(async ({ next }) => {
	const userId = await getCurrentUserId();

	if (userId === null) {
		throw new Response("Unauthorized", {
			status: 401,
		});
	}

	return next({
		context: {
			userId,
		},
	});
});
