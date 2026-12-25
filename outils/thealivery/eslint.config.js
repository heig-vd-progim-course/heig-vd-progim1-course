// Configuration ESLint : règles recommandées, avec vérification des types, et
// limites de complexité et de longueur. Les seuils sont ceux d'ESLint et de
// SonarJS par défaut, sauf la complexité cyclomatique : 10, la limite de McCabe,
// car celle d'ESLint (20) laisse passer trop de choses. Voir l'ADR 0011.
import js from "@eslint/js";
import sonarjs from "eslint-plugin-sonarjs";
import tseslint from "typescript-eslint";

/** Les commentaires et les lignes vides ne comptent pas : ils aident à lire. */
const codeOnly = { skipBlankLines: true, skipComments: true };

export default tseslint.config(
	{
		ignores: [
			"node_modules/",
			"coverage/",
			"rapports/",
			".stryker-tmp/",
			"test-results/",
		],
	},
	js.configs.recommended,
	...tseslint.configs.strictTypeChecked,
	sonarjs.configs.recommended,
	{
		// Pas de « eslint-disable » : une règle se respecte ou se discute ici
		linterOptions: { noInlineConfig: true },
		languageOptions: {
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
	},
	{
		files: ["src/**/*.ts"],
		rules: {
			complexity: ["error", 10],
			"max-depth": ["error", 4],
			"max-lines": ["error", { max: 300, ...codeOnly }],
			"max-lines-per-function": ["error", { max: 50, ...codeOnly }],
			"max-params": ["error", 3],
			"max-statements": ["error", 10],
			"sonarjs/cognitive-complexity": ["error", 15],
		},
	},
	{
		files: ["**/*.js", "**/*.mjs", "**/*.cjs"],
		...tseslint.configs.disableTypeChecked,
	},
	{
		files: ["**/*.cjs"],
		languageOptions: {
			sourceType: "commonjs",
			globals: { module: "writable" },
		},
	},
);
