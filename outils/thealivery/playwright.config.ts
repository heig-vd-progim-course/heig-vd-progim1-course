// Tests de l'interface, dans le Chrome installé sur la machine : aucun
// navigateur n'est téléchargé. Les animations sont réduites, donc immédiates.
import { defineConfig } from "@playwright/test";

export default defineConfig({
	testDir: "tests/ui",
	globalSetup: "./tests/ui/construire.ts",
	fullyParallel: true,
	forbidOnly: true,
	workers: 6,
	timeout: 15_000,
	reporter: "list",
	use: {
		channel: "chrome",
		baseURL: "http://jeu.test",
		contextOptions: { reducedMotion: "reduce" },
		viewport: { width: 900, height: 1400 },
	},
});
