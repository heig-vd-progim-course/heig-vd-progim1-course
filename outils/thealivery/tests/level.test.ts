import { describe, expect, it } from "vitest";
import {
	hasTraps,
	solutionOf,
	usesCups,
	type LevelSpec,
} from "../src/domaine/level.ts";
import { program, street } from "./helpers.ts";

const level = (grid: string, ...cards: string[]): LevelSpec => ({
	id: "test",
	instruction: "",
	streets: [street("T> . ."), street(grid)],
	cards: program(...cards),
});

describe("usesCups", () => {
	it("reconnaît une maison en commande, dans n'importe quelle rue", () => {
		expect(usesCups(level("T> M2 M", "avancer"))).toBe(true);
		expect(usesCups(level("T> M M", "avancer", "livrer"))).toBe(false);
	});

	it.each(["remplir 2", "ajouter 1"])("reconnaît la carte %s", (card) => {
		expect(usesCups(level("T> M", "avancer", card))).toBe(true);
	});
});

describe("les pièges", () => {
	it("ne font pas partie de la solution", () => {
		const trapped = level("T> M", "avancer", "piège : ramasser", "livrer");
		expect(hasTraps(trapped)).toBe(true);
		expect(solutionOf(trapped).map(({ type }) => type)).toEqual([
			"move",
			"deliver",
		]);
	});

	it("sont absents d'un niveau ordinaire", () => {
		const plain = level("T> M", "avancer", "livrer");
		expect(hasTraps(plain)).toBe(false);
		expect(solutionOf(plain)).toEqual(plain.cards);
	});
});
