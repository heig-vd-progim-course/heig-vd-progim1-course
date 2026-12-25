// Mélanger des cartes. Le hasard est reçu en paramètre : les tests le fixent.

import type { CardSpec } from "./cards.ts";

/** Un tirage dans [0, 1), comme Math.random. */
export type Draw = () => number;

const MAX_TRIES = 20;

const typesOf = (cards: readonly CardSpec[]): string =>
	cards.map((card) => card.type).join();

/** Mélange de Fisher-Yates, dans une copie. */
function shuffle(cards: readonly CardSpec[], random: Draw): CardSpec[] {
	const shuffled = [...cards];
	for (let i = shuffled.length - 1; i > 0; i -= 1) {
		const j = Math.floor(random() * (i + 1));
		const [a, b] = [shuffled[i], shuffled[j]];
		if (a !== undefined && b !== undefined) {
			shuffled[i] = b;
			shuffled[j] = a;
		}
	}
	return shuffled;
}

/**
 * Mélange les cartes en évitant de rendre l'ordre de la solution : un niveau ne
 * doit jamais commencer résolu.
 */
export function shuffleApart(
	cards: readonly CardSpec[],
	solution: readonly CardSpec[],
	random: Draw,
): CardSpec[] {
	for (let attempt = 0; attempt < MAX_TRIES; attempt += 1) {
		const shuffled = shuffle(cards, random);
		if (shuffled.length < 2 || typesOf(shuffled) !== typesOf(solution)) {
			return shuffled;
		}
	}
	return [...cards].reverse();
}
