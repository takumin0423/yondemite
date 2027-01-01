import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "#/auth/auth.middleware";

export const checkAuth = createServerFn({
	method: "POST",
})
	.middleware([authMiddleware])
	.handler(({ context }) => {
		return {
			userId: context.userId,
		};
	});
