// La validation d'un niveau écrit par l'enseignant. Un niveau invalide n'est
// jamais montré : il est remplacé par la liste de ses erreurs.

import { parseCard, type CardError } from "./card-parser.ts";
import type { CardSpec } from "./cards.ts";
import { runLevel } from "./engine.ts";
import { checkJumps, type JumpError } from "./jump-rules.ts";
import { solutionOf, type LevelSpec } from "./level.ts";
import { parseStreet, type GridError } from "./street-parser.ts";
import type { ObstacleKind, Position, Street } from "./street.ts";
import { failedCardOf, type Failure } from "./trace.ts";

/** Un niveau tel que le lecteur l'a trouvé dans la page, pas encore vérifié. */
export interface RawLevel {
	readonly id: string | null;
	readonly instruction: string;
	readonly grids: readonly string[];
	readonly cards: readonly string[];
}

export type LevelError =
	| { readonly code: "MISSING_ID" }
	| { readonly code: "DUPLICATE_ID"; readonly id: string }
	| { readonly code: "NO_GRID" }
	| (GridError & { readonly street: number })
	| { readonly code: "NO_CARDS" }
	| (CardError & { readonly card: number })
	| JumpError
	| {
			readonly code: "SOLUTION_FAILS";
			readonly street: number;
			/** La carte fautive, par sa position dans la liste écrite, pièges compris. */
			readonly card: number | null;
			readonly outcome: Failure;
	  };

type ValidationResult =
	| { readonly ok: true; readonly level: LevelSpec }
	| { readonly ok: false; readonly errors: readonly LevelError[] };

interface ValidationOptions {
	/** Les identifiants déjà pris par les niveaux précédents de la page. */
	readonly usedIds?: ReadonlySet<string>;
	/** La sorte de chaque obstacle, décidée par le rendu de la rue. */
	readonly chooseObstacle?: (
		street: number,
		position: Position,
	) => ObstacleKind;
}

/** Ce qu'une lecture a donné, et les erreurs trouvées en chemin. */
interface Parsed<T> {
	readonly values: readonly T[];
	readonly errors: readonly LevelError[];
}

function checkId(id: string, usedIds?: ReadonlySet<string>): LevelError[] {
	if (id === "") {
		return [{ code: "MISSING_ID" }];
	}
	return usedIds?.has(id) === true ? [{ code: "DUPLICATE_ID", id }] : [];
}

function parseStreets(
	grids: readonly string[],
	choose: ValidationOptions["chooseObstacle"] = () => "pond",
): Parsed<Street> {
	const parsed = grids.map((grid, street) =>
		parseStreet(grid, (position) => choose(street, position)),
	);
	return {
		values: parsed.flatMap((result) => (result.ok ? [result.street] : [])),
		errors:
			grids.length === 0
				? [{ code: "NO_GRID" }]
				: parsed.flatMap((result, street) =>
						result.ok ? [] : result.errors.map((e) => ({ ...e, street })),
					),
	};
}

function parseCards(lines: readonly string[]): Parsed<CardSpec> {
	const parsed = lines.map(parseCard);
	return {
		values: parsed.flatMap((result) => (result.ok ? [result.card] : [])),
		errors:
			lines.length === 0
				? [{ code: "NO_CARDS" }]
				: parsed.flatMap((result, card) =>
						result.ok ? [] : [{ ...result.error, card }],
					),
	};
}

/** La solution de l'enseignant doit réussir sur chaque rue. */
function checkSolution(level: LevelSpec): LevelError[] {
	const solution = solutionOf(level);
	const { outcome, streetIndex: street } = runLevel(level, solution);
	if (outcome.kind === "success") {
		return [];
	}
	const failed = solution[failedCardOf(outcome) ?? -1];
	const card = failed === undefined ? null : level.cards.indexOf(failed);
	return [{ code: "SOLUTION_FAILS", street, card, outcome }];
}

/**
 * Vérifie un niveau dans l'ordre : son identifiant, ses grilles, ses cartes,
 * ses sauts, puis seulement s'il n'y a aucune autre erreur, que la solution
 * de l'enseignant réussit sur chaque rue.
 */
export function validateLevel(
	raw: RawLevel,
	options: ValidationOptions = {},
): ValidationResult {
	const id = raw.id?.trim() ?? "";
	const streets = parseStreets(raw.grids, options.chooseObstacle);
	const cards = parseCards(raw.cards);
	const level: LevelSpec = {
		id,
		instruction: raw.instruction.trim(),
		streets: streets.values,
		cards: cards.values,
	};
	const written = [
		...checkId(id, options.usedIds),
		...streets.errors,
		...cards.errors,
		// Une carte illisible manque à la liste : juger les sauts accuserait à tort
		...(cards.errors.length > 0 ? [] : checkJumps(cards.values)),
	];
	const errors = written.length > 0 ? written : checkSolution(level);
	return errors.length > 0 ? { ok: false, errors } : { ok: true, level };
}
