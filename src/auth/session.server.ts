import { getRequestHeaders } from "@tanstack/react-start/server";
import { getAuth } from "#/auth/auth.server";
import { parseUserId, type UserId } from "#/features/users/domain/user-id";

export async function getCurrentUserId(): Promise<UserId | null> {
	const session = await getAuth().api.getSession({
		headers: getRequestHeaders(),
	});

	return session ? parseUserId(session.user.id) : null;
}
