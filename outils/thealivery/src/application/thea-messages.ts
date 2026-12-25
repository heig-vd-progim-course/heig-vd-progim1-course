// Ce que dit Théa. Le domaine rend des raisons et des événements ; ils sont mis
// en mots ici, un par ligne.

import type { CardSpec } from "../domaine/cards.ts";
import { cardNumbers, sectionsOf, type Program } from "../domaine/program.ts";
import type {
	CardFailureReason,
	Outcome,
	Step,
	StepEvent,
} from "../domaine/trace.ts";
import { plural, remaining } from "./french.ts";

const CARD_FAILURES: Readonly<Record<CardFailureReason, string>> = {
	FELL_IN_POND: "Plouf ! Je suis tombée dans une mare.",
	FELL_IN_HOLE: "Aïe ! Je suis tombée dans un trou.",
	LEFT_TOWN: "Je ne peux pas sortir du quartier.",
	NOTHING_TO_PICK: "Je n'ai rien à ramasser.",
	NOBODY_HERE: "Personne n'attend de thé ici.",
	TARGET_SET_ASIDE:
		"Je ne trouve pas la carte où aller : elle est mise de côté.",
	LOOPS_FOREVER: "Je tourne en rond ! Ma tournée ne finit jamais.",
	CART_EMPTY: "Il me manque des tasses pour cette commande.",
};

/**
 * Ce que dit Théa à la fin d'une exécution. Quand le niveau a plusieurs rues,
 * un échec dit dans quelle rue il a eu lieu.
 */
export function theaSays(
	outcome: Outcome,
	street = 0,
	streetCount = 1,
): string {
	if (outcome.kind === "success") {
		return "Tournée terminée !";
	}
	const prefix = streetCount > 1 ? `Rue ${String(street + 1)} : ` : "";
	switch (outcome.reason) {
		case "ROUND_NOT_FINISHED":
			return `${prefix}Ma tournée n'est pas finie : il reste ${remaining(outcome.houses, outcome.leaves)}.`;
		case "EXTRA_CARD":
			return "Ma tournée est faite, mais une carte est en trop : mettez-la de côté.";
		default:
			return prefix + CARD_FAILURES[outcome.reason];
	}
}

/** Ce que Théa a sous les yeux quand elle parle d'une étape. */
interface Told {
	readonly step: Step;
	readonly card: CardSpec | undefined;
	readonly program: Program;
	readonly withCups: boolean;
}

/** Le numéro affiché d'une carte, par sa position dans la tournée. */
function numberAt(program: Program, index: number): string {
	return String(cardNumbers(program)[index] ?? "?");
}

function sayJump({ card, program }: Told): string {
	const target = program.findIndex(({ id }) => id === card?.target);
	const number = numberAt(program, target);
	return card?.type === "if-house"
		? `Une maison attend ici : je saute à la carte ${number}.`
		: `Je reprends à la carte ${number}.`;
}

function sayReturn({ step, card, program }: Told): string {
	const back = step.returnTo ?? 0;
	// La section de l'appel : la reprise peut tomber juste à sa fin
	const caller = sectionsOf(program).find(({ end }) => back <= end);
	const finished = caller?.header?.id;
	const over =
		finished === undefined
			? "ma tournée est finie"
			: `la routine ${finished} est finie aussi`;
	const rest =
		back === caller?.end
			? over
			: `je reprends à la carte ${numberAt(program, back)}`;
	return `Fin de la routine ${card?.id ?? ""} : ${rest}.`;
}

function sayAdd({ step, card }: Told): string {
	const amount = card?.amount ?? 0;
	const added = amount === 1 ? "Une tasse" : plural(amount, "tasse");
	return `${added} de plus : j'en ai ${String(step.thea.cups)}.`;
}

const STEPS: Readonly<Partial<Record<StepEvent, (told: Told) => string>>> = {
	deliver: ({ step, withCups }) =>
		withCups
			? `Votre thé ! Il me reste ${plural(step.thea.cups, "tasse")}.`
			: "Votre thé !",
	"pick-up": () => "Des feuilles de thé, parfait.",
	jump: sayJump,
	"no-jump": () => "Pas de maison ici, je continue.",
	call: ({ card }) => `J'appelle la routine ${card?.target ?? ""}.`,
	return: sayReturn,
	fill: ({ step }) =>
		`Ma charrette contient ${plural(step.thea.cups, "tasse")}.`,
	add: sayAdd,
};

/**
 * Ce que dit Théa pendant une étape réussie, ou rien. Avec `withCups`, elle
 * dit aussi combien de tasses il lui reste après une livraison.
 */
export function stepSays(
	step: Step,
	program: Program,
	withCups = false,
): string | null {
	const card = program[step.cardIndex];
	return STEPS[step.event]?.({ step, card, program, withCups }) ?? null;
}

/** Le message de l'aide, après le troisième essai raté. */
export function helpSays(locked: number): string {
	return locked === 1
		? "J'ai placé la première carte pour vous."
		: `J'ai placé les ${String(locked)} premières cartes pour vous.`;
}
