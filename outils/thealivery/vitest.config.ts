import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["tests/**/*.test.ts"],
		setupFiles: ["tests/setup.ts"],
		coverage: {
			include: ["src/domaine/**"],
			thresholds: { lines: 99, branches: 95 },
		},
	},
});
