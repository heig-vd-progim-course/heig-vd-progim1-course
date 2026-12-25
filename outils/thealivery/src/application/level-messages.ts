// Les messages pour l'enseignant, quand un niveau est invalide.

import type { CardFailureReason, Failure } from "../domaine/trace.ts";
import type { LevelError } from "../domaine/validation.ts";
import { remaining } from "./french.ts";

/** Une description courte, entre parenthèses, pour l'enseignant. */
const CARD_FAILURES_SHORT: Readonly<Record<CardFailureReason, string>> = {
	FELL_IN_POND: "mare",
	FELL_IN_HOLE: "trou",
	LEFT_TOWN: "bord du quartier",
	NOTHING_TO_PICK: "rien à ramasser",
	NOBODY_HERE: "personne à livrer",
	TARGET_SET_ASIDE: "carte visée absente",
	LOOPS_FOREVER: "boucle infinie",
	CART_EMPTY: "tasses manquantes",
};

function solutionFails(outcome: Failure, card: number | null): string {
	switch (outcome.reason) {
		case "ROUND_NOT_FINISHED":
			return `la solution ne finit pas la tournée : il reste ${remaining(outcome.houses, outcome.leaves)}.`;
		case "EXTRA_CARD":
			return "la solution a une carte en trop.";
		default:
			return `la solution échoue à la carte ${String((card ?? 0) + 1)} (${CARD_FAILURES_SHORT[outcome.reason]}).`;
	}
}

/** « la carte 3 (avancer) » */
function named(error: {
	readonly card: number;
	readonly word: string;
}): string {
	return `la carte ${String(error.card + 1)} (${error.word})`;
}

type Code = LevelError["code"];
type ErrorOf<C extends Code> = Extract<LevelError, { readonly code: C }>;

/** Une phrase par erreur : le compilateur refuse qu'il en manque une. */
const DESCRIPTIONS: {
	readonly [C in Code]: (error: ErrorOf<C>) => string;
} = {
	MISSING_ID: () => "il manque data-id.",
	DUPLICATE_ID: ({ id }) => `data-id ${id} est déjà utilisé.`,
	NO_GRID: () => "il manque la grille, dans un bloc text.",
	EMPTY_GRID: () => "la grille est vide.",
	UNKNOWN_SYMBOL: ({ symbol, line }) =>
		`symbole inconnu ${symbol}, ligne ${String(line)}.`,
	ROW_LENGTH: ({ line, found, expected }) =>
		`la ligne ${String(line)} a ${String(found)} cases au lieu de ${String(expected)}.`,
	THEA_COUNT: () => "la grille doit contenir exactement une Théa.",
	NO_CARDS: () => "il manque la liste des cartes.",
	UNKNOWN_CARD: ({ word }) => `carte inconnue ${word}.`,
	MISSING_TARGET: (e) => `${named(e)} doit viser une carte, avec -> nom.`,
	UNEXPECTED_TARGET: (e) => `${named(e)} n'est pas un saut : retirez -> nom.`,
	MISSING_AMOUNT: (e) =>
		`${named(e)} doit donner un nombre de tasses, par exemple ${e.word} 3.`,
	UNEXPECTED_AMOUNT: (e) => `${named(e)} ne prend pas de nombre.`,
	MISSING_NAME: ({ card }) =>
		`la carte ${String(card + 1)} doit nommer sa routine, par exemple routine demi-tour.`,
	ROUTINE_FIRST: () =>
		"la liste commence par une routine : écrivez d'abord le programme principal.",
	EMPTY_ROUTINE: ({ name }) => `la routine ${name} n'a aucune carte.`,
	ROUTINE_TRAP: ({ name }) => `la routine ${name} ne peut pas être un piège.`,
	CALL_NOT_ROUTINE: ({ label }) =>
		`appeler -> ${label} doit viser une routine.`,
	JUMP_TO_ROUTINE: ({ label }) =>
		`un saut ne peut pas viser la routine ${label} : utilisez appeler -> ${label}.`,
	JUMP_OTHER_SECTION: ({ label }) =>
		`le saut vers {#${label}} sort de sa liste : un saut reste dans le programme principal, ou dans sa routine.`,
	DUPLICATE_LABEL: ({ label }) =>
		`l'étiquette {#${label}} est utilisée deux fois.`,
	UNKNOWN_LABEL: ({ label }) =>
		`aucune carte ne porte l'étiquette {#${label}}.`,
	SOLUTION_FAILS: ({ outcome, card }) => solutionFails(outcome, card),
};

/** Le message qui remplace un niveau invalide, dans la page et dans la console. */
export function levelErrorMessage(error: LevelError, streetCount = 1): string {
	const where =
		"street" in error && streetCount > 1
			? `rue ${String(error.street + 1)}, `
			: "";
	// La table garantit que la phrase reçoit l'erreur de son propre code
	const describe = DESCRIPTIONS[error.code] as (error: LevelError) => string;
	return `Niveau invalide : ${where}${describe(error)}`;
}
