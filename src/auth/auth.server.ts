import { env } from "cloudflare:workers";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { getDb } from "#/db/index.server";
import * as schema from "#/db/schema";

export function getAuth() {
	return betterAuth({
		database: drizzleAdapter(getDb(), {
			provider: "sqlite",
			usePlural: true,
			schema,
		}),
		baseURL: env.BETTER_AUTH_URL,
		secret: env.BETTER_AUTH_SECRET,
		socialProviders: {
			google: {
				clientId: env.GOOGLE_CLIENT_ID,
				clientSecret: env.GOOGLE_CLIENT_SECRET,
			},
		},
		account: {
			encryptOAuthTokens: true,
		},
		plugins: [tanstackStartCookies()],
		advanced: {
			database: {
				generateId: "serial",
			},
		},
	});
}
