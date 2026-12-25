// Tests de l'interface, avec le Chromium de Playwright, installé dans le
// devcontainer. Hors du devcontainer, `UI_CHANNEL=chrome npm run test:ui` prend
// le Chrome de la machine. Les animations sont réduites, donc immédiates.
import process from "node:process";
import { defineConfig } from "@playwright/test";

const channel = process.env.UI_CHANNEL;

export default defineConfig({
	testDir: "tests/ui",
	globalSetup: "./tests/ui/construire.ts",
	fullyParallel: true,
	forbidOnly: true,
	workers: 6,
	timeout: 15_000,
	reporter: "list",
	use: {
		...(channel === undefined ? {} : { channel }),
		baseURL: "http://jeu.test",
		contextOptions: { reducedMotion: "reduce" },
		viewport: { width: 900, height: 1400 },
	},
});
