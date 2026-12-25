// L'apparence de chaque carte : son icône, sa phrase, la couleur de son saut.

import { isJump, type CardSpec, type CardType } from "../../domaine/cards.ts";
import { cardNumbers, type Program } from "../../domaine/program.ts";

/** Une icône et sa taille d'affichage, en pixels. */
interface Icon {
	readonly name: string;
	readonly width: number;
	readonly height: number;
}

interface CardLook {
	readonly icon: Icon;
	/** La phrase, avec la cible du saut (son numéro, ou le nom de la routine). */
	readonly text: (target: string, card: CardSpec) => string;
}

const icon = (name: string, width: number, height = width): Icon => ({
	name,
	width,
	height,
});

function cups({ amount = 0 }: CardSpec): string {
	return `${String(amount)} tasse${amount > 1 ? "s" : ""}`;
}

export const LOOKS: Readonly<Record<CardType, CardLook>> = {
	move: { icon: icon("avancer", 26), text: () => "Avancer" },
	"turn-left": {
		icon: icon("tourner-gauche", 26),
		text: () => "Tourner à gauche",
	},
	"turn-right": {
		icon: icon("tourner-droite", 26),
		text: () => "Tourner à droite",
	},
	"pick-up": {
		icon: icon("ramasser", 36),
		text: () => "Ramasser les feuilles",
	},
	deliver: { icon: icon("livrer", 36, 27), text: () => "Livrer le thé" },
	"go-to": { icon: icon("aller", 32), text: (n) => `Aller à ${n}` },
	"if-house": {
		icon: icon("si", 28, 26),
		text: (n) => `Si une maison attend ici, aller à ${n}`,
	},
	call: {
		icon: icon("appeler", 28),
		text: (name) => `Appeler la routine ${name}`,
	},
	routine: {
		icon: icon("routine", 32),
		text: (_target, card) => `Routine ${card.id}`,
	},
	fill: {
		icon: icon("remplir", 18, 22),
		text: (_target, card) => `Remplir la charrette : ${cups(card)}`,
	},
	add: {
		icon: icon("ajouter", 24),
		text: (_target, card) => `Ajouter ${cups(card)}`,
	},
};

/**
 * Ce qu'une carte montre de sa cible : le nom d'une routine, ou le numéro d'une
 * carte, « ? » si elle n'est pas dans la tournée.
 */
export function targetLabel(card: CardSpec, program: Program): string | null {
	if (card.target === undefined) {
		return null;
	}
	if (card.type === "call") {
		return card.target;
	}
	const index = program.findIndex(({ id }) => id === card.target);
	return String(cardNumbers(program)[index] ?? "?");
}

/** Une couleur sur deux, pour distinguer les sauts qui se suivent. */
export function jumpColors(
	cards: readonly CardSpec[],
): ReadonlyMap<string, string> {
	return new Map(
		cards
			.filter(({ type }) => isJump(type))
			.map(({ id }, k) => [id, `var(--tl-jump-${String((k % 2) + 1)})`]),
	);
}
