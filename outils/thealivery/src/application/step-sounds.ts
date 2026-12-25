// Le bruitage de chaque étape.

import type { StepEvent } from "../domaine/trace.ts";
import type { Sound } from "./ports.ts";

const STEP_SOUNDS: Readonly<Partial<Record<StepEvent, Sound>>> = {
	move: "move",
	"turn-left": "turn",
	"turn-right": "turn",
	"pick-up": "pick-up",
	deliver: "deliver",
	jump: "jump",
	"fall-in-pond": "pond",
	"fall-in-hole": "hole",
	"bump-edge": "bump",
	"nothing-to-pick": "bump",
	"nobody-here": "bump",
	"target-missing": "bump",
	call: "jump",
	return: "jump",
	fill: "turn",
	add: "turn",
	"cart-empty": "bump",
};

export function stepSound(event: StepEvent): Sound | null {
	return STEP_SOUNDS[event] ?? null;
}
