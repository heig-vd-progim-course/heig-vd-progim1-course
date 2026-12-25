import { describe, expect, it } from "vitest";
import { describeStreet } from "../src/application/street-description.ts";
import { parseStreet } from "../src/domaine/street-parser.ts";

function describeGrid(grid: string, index = 0): string {
	const result = parseStreet(grid, ({ col }) => (col === 0 ? "pond" : "hole"));
	if (!result.ok) {
		throw new Error("grille invalide");
	}
	return describeStreet(result.street, index);
}

describe("describeStreet", () => {
	it("situe Théa et la maison", () => {
		expect(describeGrid("T> . M")).toBe(
			"Rue 1 : 1 ligne, 3 colonnes. Théa : ligne 1, colonne 1, tournée vers la droite. Maison : ligne 1, colonne 3.",
		);
	});

	it("dit tout ce que Théa peut rencontrer, et les commandes", () => {
		expect(describeGrid("f ~ M2\n~ T^ M\nf . .", 1)).toBe(
			"Rue 2 : 3 lignes, 3 colonnes. Théa : ligne 2, colonne 2, tournée vers le haut. Maisons : ligne 1, colonne 3, commande de 2 tasses ; ligne 2, colonne 3. Feuilles : ligne 1, colonne 1 ; ligne 3, colonne 1. Mare : ligne 2, colonne 1. Trou : ligne 1, colonne 2.",
		);
	});
});
