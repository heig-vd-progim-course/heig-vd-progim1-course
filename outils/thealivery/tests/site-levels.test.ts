// Tous les niveaux écrits dans les pages du site : chacun doit être valide, et
// sa solution doit réussir (US-24).
import { globSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { readMarkdownLevel } from "../src/adaptateurs/lecture/markdown-reader.ts";
import { levelErrorMessage } from "../src/application/level-messages.ts";
import { validateLevel } from "../src/domaine/validation.ts";

const LEVEL = /<div\s[^>]*class="thealivery"[^>]*>.*?<\/div>/gsu;

const pages = globSync("../../docs/**/*.md")
	.map((path) => ({
		path,
		levels: readFileSync(path, "utf8").match(LEVEL) ?? [],
	}))
	.filter(({ levels }) => levels.length > 0);

describe("les niveaux du site", () => {
	it("sont trouvés", () => {
		expect(pages.length).toBeGreaterThan(0);
	});

	it.each(pages)("sont tous valides dans $path", ({ levels }) => {
		const usedIds = new Set<string>();
		const errors = levels.flatMap((source) => {
			const raw = readMarkdownLevel(source, "");
			const result = validateLevel(raw, { usedIds });
			usedIds.add(raw.id?.trim() ?? "");
			return result.ok
				? []
				: result.errors.map((error) =>
						levelErrorMessage(error, raw.grids.length),
					);
		});
		expect(errors).toEqual([]);
	});
});
