// Construit le jeu depuis src/ avant les tests, sans toucher à docs/.
import { build } from "esbuild";

export const BUILD = "node_modules/.cache/ui";

export default async function construire(): Promise<void> {
	await build({
		entryPoints: {
			thealivery: "src/main.ts",
			"thealivery-sandbox": "src/sandbox.ts",
		},
		outdir: BUILD,
		bundle: true,
		format: "iife",
		target: "es2020",
		logLevel: "error",
	});
}
