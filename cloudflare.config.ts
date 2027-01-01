import { bindings, type CloudflareConfig } from "cf/config";

export default {
	worker: {
		name: "yondemite",
		compatibilityDate: "2026-12-17",
		observability: {
			enabled: true,
			logs: {
				enabled: true,
			},
			traces: {
				enabled: true,
				headSamplingRate: 0.05,
			},
			issues: {
				enabled: true,
			},
		},
		entrypoint: "@tanstack/react-start/server-entry",
		env: {
			DB: bindings.d1({
				name: "test-db",
				id: "11111111-1111-4111-8111-111111111111",
			}),
			BETTER_AUTH_SECRET: bindings.secret(),
			BETTER_AUTH_URL: bindings.text("http://localhost:5173"),
			GOOGLE_CLIENT_ID: bindings.secret(),
			GOOGLE_CLIENT_SECRET: bindings.secret(),
		},
	},
} satisfies CloudflareConfig;
