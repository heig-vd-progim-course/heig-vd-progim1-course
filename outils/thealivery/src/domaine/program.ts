// Les sections d'un programme. La tournée est une seule liste : le programme
// principal, puis chaque routine, qui commence par son en-tête
// (« routine demi-tour »). Le moteur, la tournée et les vues partagent ce
// découpage.

import { isHeader, type CardSpec } from "./cards.ts";

export type Program = readonly CardSpec[];

export interface Section {
	/** L'en-tête de la routine, ou null pour le programme principal. */
	readonly header: CardSpec | null;
	/** La position de la première carte de la section, après son en-tête. */
	readonly start: number;
	/** La position qui suit la dernière carte de la section. */
	readonly end: number;
}

/** Découpe une liste de cartes en sections : le programme principal d'abord. */
export function sectionsOf(program: Program): Section[] {
	const headers = program.flatMap((card, i) => (isHeader(card) ? [i] : []));
	return [-1, ...headers].map((at, k) => ({
		header: program[at] ?? null,
		start: at + 1,
		end: headers[k] ?? program.length,
	}));
}

/** La section de chaque carte, par son identifiant : 0 pour le programme principal. */
export function sectionByCard(program: Program): Map<string, number> {
	return new Map(
		sectionsOf(program).flatMap(({ header, start, end }, section) =>
			[...(header === null ? [] : [header]), ...program.slice(start, end)].map(
				(card) => [card.id, section] as const,
			),
		),
	);
}

/**
 * Le numéro affiché de chaque carte : les en-têtes n'en ont pas, et les
 * numéros continuent d'une section à l'autre, comme des adresses.
 */
export function cardNumbers(program: Program): (number | null)[] {
	let n = 0;
	return program.map((card) => {
		if (isHeader(card)) {
			return null;
		}
		n += 1;
		return n;
	});
}

/** Le nombre de cartes à exécuter, en-têtes exclus. */
export function cardCount(program: Program): number {
	return program.filter((card) => !isHeader(card)).length;
}
