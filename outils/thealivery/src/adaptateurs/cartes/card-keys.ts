// Le clavier : ce que chaque touche fait d'une carte.

import type { Place } from "../../domaine/round.ts";

/** Où se trouve la carte qui a le focus. */
export interface Situation {
	/** Sa position dans la tournée, ou null si elle est mise de côté. */
	readonly index: number | null;
	/** Le nombre de cartes de la tournée, et de la mise de côté. */
	readonly programSize: number;
	readonly asideSize: number;
	/** Vrai si le niveau a une mise de côté. */
	readonly hasAside: boolean;
}

interface Move {
	readonly place: Place;
	readonly index: number;
}

/** Le déplacement que demande une touche, ou null si elle ne sert à rien ici. */
export function moveForKey(key: string, situation: Situation): Move | null {
	const { index, programSize, asideSize, hasAside } = situation;
	if (index === null) {
		return key === "Enter" ? { place: "program", index: programSize } : null;
	}
	switch (key) {
		case "ArrowUp":
			return { place: "program", index: Math.max(0, index - 1) };
		case "ArrowDown":
			// La carte se pose après la suivante, donc deux positions plus loin
			return { place: "program", index: index + 2 };
		case "Delete":
		case "Backspace":
			return hasAside ? { place: "aside", index: asideSize } : null;
		default:
			return null;
	}
}
