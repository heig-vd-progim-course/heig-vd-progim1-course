import { describe, expect, it } from "vitest";
import type { LevelSpec } from "../src/domaine/level.ts";
import { Round } from "../src/domaine/round.ts";
import { program, street } from "./helpers.ts";

const ids = (cards: readonly { id: string }[]) => cards.map(({ id }) => id);

/** Un hasard qui garde l'ordre des cartes, quand ce n'est pas la solution. */
const KEEP = (): number => 0.99;

/** Quatre cartes : avancer, ramasser (piège), livrer, tourner. */
const LEVEL: LevelSpec = {
	id: "test",
	instruction: "",
	streets: [street("T> M")],
	cards: program("avancer", "piège : ramasser", "livrer", "tourner-gauche"),
};

const deal = () => Round.deal(LEVEL, KEEP);

/** La tournée après des déplacements qui doivent tous réussir. */
function moved(
	round: Round,
	...moves: [string, "program" | "aside", number][]
): Round {
	return moves.reduce((current, [id, place, index]) => {
		const next = current.move(id, place, index);
		if (next === null) {
			throw new Error(`${id} ne bouge pas`);
		}
		return next;
	}, round);
}

describe("Round.move", () => {
	it("ne modifie pas la tournée de départ", () => {
		const round = deal();
		const before = ids(round.program);
		expect(ids(moved(round, ["@0", "program", 4]).program)).not.toEqual(before);
		expect(ids(round.program)).toEqual(before);
	});

	it("pose une carte avant ou après celles qu'elle dépasse", () => {
		const round = deal();
		expect(ids(round.program)).toEqual(["@0", "@1", "@2", "@3"]);
		expect(ids(moved(round, ["@0", "program", 2]).program)).toEqual([
			"@1",
			"@0",
			"@2",
			"@3",
		]);
		expect(ids(moved(round, ["@3", "program", 1]).program)).toEqual([
			"@0",
			"@3",
			"@1",
			"@2",
		]);
	});

	it("garde l'ordre choisi dans la mise de côté", () => {
		const round = moved(
			deal(),
			["@1", "aside", 0],
			["@3", "aside", 1],
			["@0", "aside", 1],
		);
		expect(ids(round.aside)).toEqual(["@1", "@0", "@3"]);
		expect(ids(round.program)).toEqual(["@2"]);
	});

	it("compte la position dans la liste d'arrivée, sans décalage", () => {
		const round = moved(deal(), ["@3", "aside", 0], ["@2", "aside", 0]);
		expect(ids(moved(round, ["@3", "program", 2]).program)).toEqual([
			"@0",
			"@1",
			"@3",
		]);
		expect(ids(moved(round, ["@3", "program", 1]).program)).toEqual([
			"@0",
			"@3",
			"@1",
		]);
	});

	it("ramène une position hors de la liste à son bout", () => {
		expect(ids(moved(deal(), ["@3", "program", -5]).program)[0]).toBe("@3");
		expect(ids(moved(deal(), ["@0", "aside", 9]).aside)).toEqual(["@0"]);
	});

	it("refuse une carte inconnue", () => {
		expect(deal().move("absente", "program", 0)).toBeNull();
	});
});

describe("Round.lockFirst", () => {
	it("place les premières cartes de la solution, sans les pièges", () => {
		const round = moved(deal(), ["@2", "aside", 0]).lockFirst(2);
		expect(round === null ? null : ids(round.program)).toEqual([
			"@0",
			"@2",
			"@1",
			"@3",
		]);
		expect(round?.aside).toEqual([]);
		expect([...(round?.locked ?? [])]).toEqual(["@0", "@2"]);
	});

	it("rend null quand ces cartes sont déjà placées", () => {
		const round = deal().lockFirst(3);
		expect(round).not.toBeNull();
		expect(round?.lockFirst(3)).toBeNull();
		expect(round?.lockFirst(9)).toBeNull();
	});

	it("ne laisse rien se glisser au-dessus, ni bouger", () => {
		const round = deal().lockFirst(1);
		expect(round?.move("@0", "aside", 0)).toBeNull();
		expect(ids(round?.move("@3", "program", 0)?.program ?? [])).toEqual([
			"@0",
			"@3",
			"@1",
			"@2",
		]);
	});

	it("garde les cartes placées en tête quand on mélange", () => {
		const round = deal()
			.lockFirst(1)
			?.shuffle(() => 0);
		expect(ids(round?.program ?? [])[0]).toBe("@0");
		expect(round?.isFixed("@0")).toBe(true);
	});
});

describe("Round.move, sans effet", () => {
	it("rend null quand la carte reste où elle est", () => {
		const round = deal();
		expect(round.move("@3", "program", 4)).toBeNull();
		expect(round.move("@3", "program", 3)).toBeNull();
		expect(round.move("@0", "program", -1)).toBeNull();
		expect(moved(round, ["@1", "aside", 0]).move("@1", "aside", 5)).toBeNull();
	});
});
