// Construit le jeu : deux fichiers figés dans docs/javascripts/, versionnés.
// - thealivery.js : le jeu, chargé sur toutes les pages ;
// - thealivery-sandbox.js : le bac à sable, avec CodeMirror, chargé à la demande.
//
// Avec --check, n'écrit rien : échoue si les fichiers versionnés ne sont pas
// ceux que donne src/.
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import process from "node:process";
import { build } from "esbuild";

const checking = process.argv.includes("--check");
const banner =
	"/* Thealivery, jeu d'apprentissage du cours ProgIM1. Construit depuis outils/thealivery/, ne pas modifier à la main. CC BY-SA 4.0. */";

const common = {
	outdir: "../../docs/javascripts",
	bundle: true,
	minify: true,
	format: "iife",
	target: "es2020",
	logLevel: checking ? "error" : "info",
	write: !checking,
};

const results = await Promise.all([
	build({
		...common,
		entryPoints: { thealivery: "src/main.ts" },
		banner: { js: banner },
	}),
	build({
		...common,
		entryPoints: { "thealivery-sandbox": "src/sandbox.ts" },
		banner: {
			js: `${banner}\n/* Contient CodeMirror 6 (Marijn Haverbeke et contributeurs, licence MIT). */`,
		},
		legalComments: "none",
	}),
]);

const stale = results
	.flatMap(({ outputFiles }) => outputFiles ?? [])
	.filter(({ path, text }) => readFileSync(path, "utf8") !== text);
for (const { path } of stale) {
	process.stderr.write(
		`${basename(path)} n'est pas à jour : lancez npm run build.\n`,
	);
	process.exitCode = 1;
}
