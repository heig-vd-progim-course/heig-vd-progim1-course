// Jouer une étape sur le plateau : le mouvement de Théa, ce qu'elle dit, et
// l'ardoise. Un événement sans animation propre est un simple pas.

import { stepMood } from "../../application/moods.ts";
import { stepSays } from "../../application/thea-messages.ts";
import type { Program } from "../../domaine/program.ts";
import { ahead, type TheaState } from "../../domaine/street.ts";
import type { Step, StepEvent } from "../../domaine/trace.ts";
import { wait } from "../navigateur/motion.ts";
import type { BoardView } from "../plateau/board-view.ts";
import type { TheaSprite } from "../plateau/thea-sprite.ts";
import type { BubbleView } from "./bubble-view.ts";
import type { SlateView } from "./slate-view.ts";

type Animation = (board: BoardView, step: Step) => Promise<void>;

/** La distance d'un sursaut, en intersections. */
const BUMP = 0.2;
/** La porte est une tuile au-dessus de la dalle ; une intersection en fait six. */
const DOOR = 1 / 6;

const walk: Animation = async (board, { thea, cells }) => {
	await board.thea.move(thea.position, thea.direction);
	board.setCells(cells);
};

const fallInPond: Animation = async (board, { thea }) => {
	await board.thea.move(thea.position, thea.direction);
	board.thea.swim();
};

const fallInHole: Animation = async (board, { thea }) => {
	await board.thea.move(thea.position, thea.direction);
	await board.thea.move(thea.position, thea.direction, { scale: 0.15 });
};

/** Théa se cogne au bord : elle avance un peu, puis revient. */
const bumpEdge: Animation = async (board, { thea }) => {
	const { position, direction } = thea;
	const next = ahead(position, direction);
	const edge = {
		row: position.row + (next.row - position.row) * BUMP,
		col: position.col + (next.col - position.col) * BUMP,
	};
	await board.thea.move(edge, direction);
	await board.thea.move(position, direction);
};

/**
 * Théa monte sur la dalle, se tourne vers la porte, et entre en rapetissant et
 * en s'effaçant dans l'ombre.
 */
async function goInside(thea: TheaSprite, at: TheaState): Promise<void> {
	const { position, direction } = at;
	const door = { ...position, row: position.row - DOOR };
	thea.setMood(null);
	await thea.move(position, direction);
	thea.face("north");
	await wait(120);
	await thea.move(door, "north", { scale: 0.6, alpha: 0 });
}

/** Théa ressort, et reprend sa direction. */
async function comeOut(thea: TheaSprite, at: TheaState): Promise<void> {
	await thea.move(at.position, "south");
	thea.face(at.direction);
	thea.setMood("happy");
}

/** Livraison : la maison passe au cœur pendant que Théa est dedans. */
const enterHouse: Animation = async (board, { thea, cells }) => {
	await goInside(board.thea, thea);
	board.setCells(cells);
	await wait(250);
	await comeOut(board.thea, thea);
};

const ANIMATIONS: Readonly<Partial<Record<StepEvent, Animation>>> = {
	"fall-in-pond": fallInPond,
	"fall-in-hole": fallInHole,
	"bump-edge": bumpEdge,
	deliver: enterHouse,
};

/** Le temps de lire ce que dit Théa, en millisecondes. */
const PAUSES: Readonly<Partial<Record<StepEvent, number>>> = {
	"pick-up": 350,
	deliver: 200,
};
const DEFAULT_PAUSE = 110;

/** Les événements qui changent le nombre de tasses. */
const CUPS_CHANGE: ReadonlySet<StepEvent> = new Set(["fill", "add", "deliver"]);

interface Stage {
	readonly board: BoardView;
	readonly bubble: BubbleView;
	readonly slate: SlateView | null;
}

export class StepPlayer {
	private readonly stage: Stage;

	constructor(stage: Stage) {
		this.stage = stage;
	}

	async play(step: Step, program: Program): Promise<void> {
		const { board } = this.stage;
		const mood = stepMood(step.event);
		board.thea.setMood(mood);
		await (ANIMATIONS[step.event] ?? walk)(board, step);
		this.showCups(step);
		this.comment(step, program);
		await wait(PAUSES[step.event] ?? DEFAULT_PAUSE);
		if (mood === "happy") {
			board.thea.setMood(null);
		}
	}

	private showCups({ event, thea }: Step): void {
		const { slate } = this.stage;
		if (CUPS_CHANGE.has(event)) {
			slate?.change(thea.cups);
		} else {
			slate?.show(thea.cups);
		}
	}

	private comment(step: Step, program: Program): void {
		const { bubble, slate } = this.stage;
		const message = stepSays(step, program, slate !== null);
		if (message !== null) {
			bubble.say(message, "neutral", stepMood(step.event));
		}
	}
}
