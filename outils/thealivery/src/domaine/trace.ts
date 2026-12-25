// La trace d'une exécution : ce que le moteur rend, et que l'animateur rejoue.
// Des données seulement, sans aucune règle.

import type { Cells, TheaState } from "./street.ts";

/** Ce qui s'est passé pendant une étape, pour l'animer. */
export type StepEvent =
	| "move"
	| "turn-left"
	| "turn-right"
	| "pick-up"
	| "deliver"
	| "jump"
	| "no-jump"
	| "fall-in-pond"
	| "fall-in-hole"
	| "bump-edge"
	| "nothing-to-pick"
	| "nobody-here"
	| "target-missing"
	| "call"
	| "return"
	| "fill"
	| "add"
	| "cart-empty";

export interface Step {
	/** La carte exécutée, par sa position dans le programme. */
	readonly cardIndex: number;
	readonly event: StepEvent;
	/** Théa et les cases après la carte. */
	readonly thea: TheaState;
	readonly cells: Cells;
	/** Vrai si la carte suivante n'est pas celle du dessous. */
	readonly jumped: boolean;
	/**
	 * Pour la fin d'une routine (son en-tête, `cardIndex`) : la position où
	 * l'exécution reprend, juste après l'appel.
	 */
	readonly returnTo?: number;
}

/** Une carte qui arrête Théa. */
export type CardFailureReason =
	| "FELL_IN_POND"
	| "FELL_IN_HOLE"
	| "LEFT_TOWN"
	| "NOTHING_TO_PICK"
	| "NOBODY_HERE"
	| "TARGET_SET_ASIDE"
	| "LOOPS_FOREVER"
	| "CART_EMPTY";

export type Failure =
	| {
			readonly kind: "failure";
			readonly reason: CardFailureReason;
			readonly cardIndex: number;
	  }
	| {
			readonly kind: "failure";
			readonly reason: "ROUND_NOT_FINISHED";
			readonly houses: number;
			readonly leaves: number;
	  }
	| { readonly kind: "failure"; readonly reason: "EXTRA_CARD" };

export type FailureReason = Failure["reason"];

export type Outcome = { readonly kind: "success" } | Failure;

export interface Trace {
	readonly steps: readonly Step[];
	readonly outcome: Outcome;
}

/** Un programme joué sur toutes les rues d'un niveau. */
export interface LevelRun {
	/** Une trace par rue exécutée : on s'arrête à la première rue ratée. */
	readonly traces: readonly Trace[];
	readonly outcome: Outcome;
	/** La rue qui décide du résultat : la rue ratée, ou la dernière. */
	readonly streetIndex: number;
}

/** La carte fautive, par sa position dans le programme, s'il y en a une. */
export function failedCardOf(outcome: Outcome): number | null {
	return "cardIndex" in outcome ? outcome.cardIndex : null;
}
