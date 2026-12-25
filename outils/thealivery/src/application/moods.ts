// Les émotions de Théa, pendant une étape et à la fin d'une exécution.

import type { FailureReason, Outcome, StepEvent } from "../domaine/trace.ts";

/** Les émotions de Théa, une par sprite d'émotion du pack. */
export type Mood =
	| "ready"
	| "happy"
	| "love"
	| "splash"
	| "fall"
	| "bump"
	| "puzzled"
	| "lost"
	| "dizzy"
	| "sad"
	| "dots";

const FAILURE_MOODS: Readonly<Record<FailureReason, Mood>> = {
	FELL_IN_POND: "splash",
	FELL_IN_HOLE: "fall",
	LEFT_TOWN: "bump",
	NOTHING_TO_PICK: "puzzled",
	NOBODY_HERE: "lost",
	TARGET_SET_ASIDE: "puzzled",
	LOOPS_FOREVER: "dizzy",
	CART_EMPTY: "sad",
	ROUND_NOT_FINISHED: "sad",
	EXTRA_CARD: "dots",
};

/** L'émotion de Théa à la fin d'une exécution. */
export function moodOf(outcome: Outcome): Mood {
	return outcome.kind === "success" ? "love" : FAILURE_MOODS[outcome.reason];
}

const STEP_MOODS: Readonly<Partial<Record<StepEvent, Mood>>> = {
	deliver: "happy",
	"pick-up": "happy",
	"fall-in-pond": "splash",
	"fall-in-hole": "fall",
	"bump-edge": "bump",
	"nothing-to-pick": "puzzled",
	"nobody-here": "lost",
	"target-missing": "puzzled",
	"cart-empty": "sad",
};

/** L'émotion de Théa pendant une étape, s'il y en a une. */
export function stepMood(event: StepEvent): Mood | null {
	return STEP_MOODS[event] ?? null;
}
