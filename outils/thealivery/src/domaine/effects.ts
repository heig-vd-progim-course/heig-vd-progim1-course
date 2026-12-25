// L'effet de chaque carte (patron Commande) : une carte reçoit la situation de
// Théa, et rend ce qui change. Ajouter une carte, c'est d'abord ajouter une
// ligne à la table EFFECTS.

import type { CardSpec, CardType } from "./cards.ts";
import {
	ahead,
	cellAt,
	isInside,
	orderAt,
	turnLeft,
	turnRight,
	type Cell,
	type Cells,
	type Street,
	type TheaState,
} from "./street.ts";
import type { CardFailureReason, StepEvent } from "./trace.ts";

/** Une carte qui s'exécute : toutes, sauf l'en-tête d'une routine. */
export type Instruction = CardSpec & {
	readonly type: Exclude<CardType, "routine">;
};

export function isInstruction(card: CardSpec): card is Instruction {
	return card.type !== "routine";
}

/** Un appel en cours : l'en-tête de la routine, et où reprendre ensuite. */
export interface Frame {
	readonly header: number;
	readonly returnTo: number;
}

/** Ce que voit une carte au moment de s'exécuter. */
interface Situation {
	readonly street: Street;
	readonly thea: TheaState;
	readonly cells: Cells;
	/** La position de la carte dans le programme. */
	readonly pc: number;
	readonly card: Instruction;
	/** La position de la carte visée, si elle est dans la tournée. */
	readonly target: number | undefined;
}

/** Ce que fait une carte : son effet, ou la raison de son échec. */
interface Effect {
	readonly event: StepEvent;
	readonly thea: TheaState;
	/** Ce que devient la case où se trouve Théa. */
	readonly cell?: Cell;
	/** La position de la carte suivante. */
	readonly next: number;
	readonly failure?: CardFailureReason;
	/** Pour un appel : où reprendre à la fin de la routine. */
	readonly call?: Frame;
}

type CardEffect = (situation: Situation) => Effect;

const FALLS: Readonly<Partial<Record<Cell, [StepEvent, CardFailureReason]>>> = {
	pond: ["fall-in-pond", "FELL_IN_POND"],
	hole: ["fall-in-hole", "FELL_IN_HOLE"],
};

/** La carte réussit, et la suivante est celle du dessous. */
function proceed(
	{ thea, pc }: Situation,
	event: StepEvent,
	change: { readonly thea?: Partial<TheaState>; readonly cell?: Cell } = {},
): Effect {
	const { cell } = change;
	return {
		event,
		thea: { ...thea, ...change.thea },
		next: pc + 1,
		...(cell === undefined ? {} : { cell }),
	};
}

/** La carte arrête Théa. */
function fail(
	{ thea, pc }: Situation,
	event: StepEvent,
	failure: CardFailureReason,
): Effect {
	return { event, thea, next: pc, failure };
}

const move: CardEffect = (situation) => {
	const { street, thea, cells } = situation;
	const position = ahead(thea.position, thea.direction);
	if (!isInside(street, position)) {
		return fail(situation, "bump-edge", "LEFT_TOWN");
	}
	const fall = FALLS[cellAt(cells, position)];
	return fall === undefined
		? proceed(situation, "move", { thea: { position } })
		: fail({ ...situation, thea: { ...thea, position } }, ...fall);
};

const pickUp: CardEffect = (situation) =>
	cellAt(situation.cells, situation.thea.position) === "leaves"
		? proceed(situation, "pick-up", { cell: "free" })
		: fail(situation, "nothing-to-pick", "NOTHING_TO_PICK");

const deliver: CardEffect = (situation) => {
	const { street, thea, cells } = situation;
	if (cellAt(cells, thea.position) !== "house") {
		return fail(situation, "nobody-here", "NOBODY_HERE");
	}
	const cups = thea.cups - orderAt(street, thea.position);
	return cups < 0
		? fail(situation, "cart-empty", "CART_EMPTY")
		: proceed(situation, "deliver", { thea: { cups }, cell: "delivered" });
};

const goTo: CardEffect = (situation) => {
	const { thea, target } = situation;
	return target === undefined
		? fail(situation, "target-missing", "TARGET_SET_ASIDE")
		: { event: "jump", thea, next: target };
};

const ifHouse: CardEffect = (situation) =>
	cellAt(situation.cells, situation.thea.position) === "house"
		? goTo(situation)
		: proceed(situation, "no-jump");

const call: CardEffect = (situation) => {
	const { thea, pc, target: header } = situation;
	return header === undefined
		? goTo(situation)
		: {
				event: "call",
				thea,
				next: header + 1,
				call: { header, returnTo: pc + 1 },
			};
};

const EFFECTS: Readonly<Record<Instruction["type"], CardEffect>> = {
	move,
	"turn-left": (s) =>
		proceed(s, "turn-left", {
			thea: { direction: turnLeft(s.thea.direction) },
		}),
	"turn-right": (s) =>
		proceed(s, "turn-right", {
			thea: { direction: turnRight(s.thea.direction) },
		}),
	"pick-up": pickUp,
	deliver,
	"go-to": goTo,
	"if-house": ifHouse,
	call,
	fill: (s) => proceed(s, "fill", { thea: { cups: s.card.amount ?? 0 } }),
	add: (s) =>
		proceed(s, "add", {
			thea: { cups: s.thea.cups + (s.card.amount ?? 0) },
		}),
};

/** Exécute une carte. */
export function applyCard(situation: Situation): Effect {
	return EFFECTS[situation.card.type](situation);
}
