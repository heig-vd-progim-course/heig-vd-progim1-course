import { describe, expect, it } from "vitest";
import { parseCard } from "../src/domaine/card-parser.ts";
import { isJump, WORDS } from "../src/domaine/cards.ts";

describe("parseCard", () => {
	it.each(
		[...WORDS].filter(
			([, type]) => !isJump(type) && type !== "fill" && type !== "add",
		),
	)("lit le mot %s", (word, type) => {
		expect(parseCard(word, 0)).toEqual({
			ok: true,
			card: { id: "@0", type, trap: false },
		});
	});

	it("donne à une carte sans étiquette un identifiant tiré de sa position", () => {
		expect(parseCard("avancer", 3)).toMatchObject({ card: { id: "@3" } });
	});

	it("lit une étiquette {#nom}, qui devient l'identifiant", () => {
		expect(parseCard("avancer {#debut}", 0)).toEqual({
			ok: true,
			card: { id: "debut", type: "move", trap: false },
		});
	});

	it("lit un saut -> nom", () => {
		expect(parseCard("si-maison -> fin", 1)).toEqual({
			ok: true,
			card: { id: "@1", type: "if-house", trap: false, target: "fin" },
		});
		expect(parseCard("aller->debut", 2)).toMatchObject({
			card: { type: "go-to", target: "debut" },
		});
	});

	it("lit un saut qui porte aussi une étiquette", () => {
		expect(parseCard("aller -> debut {#retour}", 2)).toEqual({
			ok: true,
			card: { id: "retour", type: "go-to", trap: false, target: "debut" },
		});
	});

	it("lit une carte piège, avec ou sans espace avant les deux-points", () => {
		expect(parseCard("piège : tourner-gauche", 0)).toMatchObject({
			card: { type: "turn-left", trap: true },
		});
		expect(parseCard("piège: ramasser", 0)).toMatchObject({
			card: { type: "pick-up", trap: true },
		});
	});

	it("ignore les espaces autour de la carte", () => {
		expect(parseCard("  livrer  ", 0)).toMatchObject({
			ok: true,
			card: { type: "deliver" },
		});
	});

	it("refuse un mot inconnu", () => {
		expect(parseCard("sauter", 0)).toEqual({
			ok: false,
			error: { code: "UNKNOWN_CARD", word: "sauter" },
		});
	});

	it("refuse un saut sans carte visée", () => {
		expect(parseCard("aller", 0)).toEqual({
			ok: false,
			error: { code: "MISSING_TARGET", word: "aller" },
		});
	});

	it("refuse une carte visée sur une carte qui n'est pas un saut", () => {
		expect(parseCard("avancer -> fin", 0)).toEqual({
			ok: false,
			error: { code: "UNEXPECTED_TARGET", word: "avancer" },
		});
	});
});

describe("parseCard, la forme exacte", () => {
	const ok = (text: string) => {
		const parsed = parseCard(text, 0);
		return parsed.ok ? parsed.card : parsed.error;
	};

	it("lit un nombre de tasses à plusieurs chiffres", () => {
		expect(ok("remplir   12")).toEqual({
			id: "@0",
			type: "fill",
			trap: false,
			amount: 12,
		});
		expect(ok("ajouter 1 {#plus}")).toEqual({
			id: "plus",
			type: "add",
			trap: false,
			amount: 1,
		});
	});

	it("exige un nombre où il en faut un, et seulement là", () => {
		expect(ok("remplir")).toEqual({ code: "MISSING_AMOUNT", word: "remplir" });
		expect(ok("avancer 2")).toEqual({
			code: "UNEXPECTED_AMOUNT",
			word: "avancer",
		});
		expect(ok("remplir 3 tasses")).toEqual({
			code: "UNKNOWN_CARD",
			word: "remplir 3 tasses",
		});
		expect(ok("vite remplir 3")).toEqual({
			code: "UNKNOWN_CARD",
			word: "vite remplir 3",
		});
	});

	it("lit l'en-tête d'une routine", () => {
		expect(ok("routine   demi-tour")).toEqual({
			id: "demi-tour",
			type: "routine",
			trap: false,
		});
		expect(ok("piège : routine x")).toEqual({
			id: "x",
			type: "routine",
			trap: true,
		});
		expect(ok("routine")).toEqual({ code: "MISSING_NAME", word: "routine" });
		expect(ok("routine x -> y")).toEqual({
			code: "UNEXPECTED_TARGET",
			word: "routine",
		});
	});

	it("ne prend pas pour une routine un mot qui y ressemble", () => {
		expect(ok("routinex")).toEqual({ code: "UNKNOWN_CARD", word: "routinex" });
		expect(ok("une routine x")).toEqual({
			code: "UNKNOWN_CARD",
			word: "une routine x",
		});
		expect(ok("routine x y")).toEqual({
			code: "UNKNOWN_CARD",
			word: "routine x y",
		});
	});

	it("n'accepte piège, l'étiquette et la cible qu'à leur place", () => {
		expect(ok("piège  :   avancer")).toMatchObject({ trap: true });
		expect(ok("avancer piège : x")).toMatchObject({ code: "UNKNOWN_CARD" });
		expect(ok("avancer {#a} vite")).toMatchObject({ code: "UNKNOWN_CARD" });
		expect(ok("aller -> a b")).toMatchObject({ code: "UNKNOWN_CARD" });
		expect(ok("aller  ->  a   {#b}  ")).toEqual({
			id: "b",
			type: "go-to",
			trap: false,
			target: "a",
		});
		expect(ok("appeler -> x")).toMatchObject({ type: "call", target: "x" });
	});

	it("ne confond pas un mot avec une propriété de JavaScript", () => {
		expect(ok("constructor")).toEqual({
			code: "UNKNOWN_CARD",
			word: "constructor",
		});
	});
});

describe("isJump", () => {
	it("reconnaît les deux cartes de saut", () => {
		expect(isJump("go-to")).toBe(true);
		expect(isJump("if-house")).toBe(true);
		expect(isJump("move")).toBe(false);
	});
});
