// Le moteur (patron Interpréteur) : il exécute un programme sur une rue, carte
// par carte, avec un compteur de programme et une pile d'adresses de retour
// pour les routines, et rend la trace complète de l'exécution. Il ne connaît ni
// le temps ni l'affichage : l'animateur rejoue la trace ensuite.

import type { CardSpec } from "./cards.ts";
import {
	applyCard,
	isInstruction,
	type Frame,
	type Instruction,
} from "./effects.ts";
import { hasTraps, solutionOf, type LevelSpec } from "./level.ts";
import type { Program } from "./program.ts";
import {
	count,
	withCell,
	type Cells,
	type Street,
	type TheaState,
} from "./street.ts";
import type {
	CardFailureReason,
	LevelRun,
	Outcome,
	Step,
	Trace,
} from "./trace.ts";

/** Au-delà, Théa tourne en rond : le programme ne s'arrête jamais. */
export const MAX_STEPS = 100;

/** Une exécution en cours. Elle ne sort jamais de ce module : seule sa trace sort. */
class Execution {
	readonly steps: Step[] = [];
	private readonly street: Street;
	private readonly program: Program;
	private readonly positions: ReadonlyMap<string, number>;
	private readonly calls: Frame[] = [];
	private thea: TheaState;
	private cells: Cells;
	/** Le compteur de programme : la position de la carte à exécuter. */
	private pc = 0;

	constructor(street: Street, program: Program) {
		this.street = street;
		this.program = program;
		this.positions = new Map(program.map((card, i) => [card.id, i]));
		this.thea = street.start;
		this.cells = street.cells;
	}

	/** Joue une étape. Rend le résultat quand l'exécution est finie, sinon null. */
	advance(): Outcome | null {
		const card = this.program[this.pc];
		const inSection = card !== undefined && isInstruction(card);
		const caller = this.calls.at(-1);
		if (!inSection && caller === undefined) {
			return this.judge();
		}
		if (this.steps.length >= MAX_STEPS) {
			// La carte fautive est l'appel en cours, s'il y en a un
			return this.failAt(caller?.header ?? this.pc, "LOOPS_FOREVER");
		}
		return inSection ? this.execute(card) : this.leaveRoutine();
	}

	private failAt(cardIndex: number, reason: CardFailureReason): Outcome {
		return { kind: "failure", reason, cardIndex };
	}

	private execute(card: Instruction): Outcome | null {
		const { pc, street, thea, cells } = this;
		const target = this.positionOf(card);
		const effect = applyCard({ street, thea, cells, pc, card, target });
		this.thea = effect.thea;
		this.cells = withCell(cells, effect.thea.position, effect.cell);
		const jumped = effect.failure === undefined && effect.next !== pc + 1;
		this.record({ cardIndex: pc, event: effect.event, jumped });
		if (effect.failure !== undefined) {
			return this.failAt(pc, effect.failure);
		}
		return this.goOn(effect.next, effect.call);
	}

	private positionOf(card: CardSpec): number | undefined {
		return card.target === undefined
			? undefined
			: this.positions.get(card.target);
	}

	private goOn(next: number, call?: Frame): null {
		if (call !== undefined) {
			this.calls.push(call);
		}
		this.pc = next;
		return null;
	}

	/** Fin de routine : l'exécution reprend après l'appel. */
	private leaveRoutine(): null {
		const { header, returnTo } = this.calls.pop() ?? { header: 0, returnTo: 0 };
		this.record({ cardIndex: header, event: "return", jumped: true, returnTo });
		return this.goOn(returnTo);
	}

	private record(step: Omit<Step, "thea" | "cells">): void {
		this.steps.push({ ...step, thea: this.thea, cells: this.cells });
	}

	/** La tournée est finie : tout est-il livré et ramassé ? */
	private judge(): Outcome {
		const houses = count(this.cells, "house");
		const leaves = count(this.cells, "leaves");
		return houses > 0 || leaves > 0
			? { kind: "failure", reason: "ROUND_NOT_FINISHED", houses, leaves }
			: { kind: "success" };
	}
}

/**
 * Exécute un programme sur une rue, depuis le départ de Théa. Le programme
 * principal s'arrête au premier en-tête de routine ; une routine se termine au
 * prochain en-tête ou à la fin de la liste, et l'exécution reprend après
 * l'appel.
 */
export function run(street: Street, program: Program): Trace {
	const execution = new Execution(street, program);
	let outcome: Outcome | null = null;
	while (outcome === null) {
		outcome = execution.advance();
	}
	return { steps: execution.steps, outcome };
}

/**
 * Joue un programme sur toutes les rues d'un niveau, puis applique la règle
 * des pièges : s'il y en a, le programme ne doit pas avoir plus de cartes que
 * la solution, même s'il réussit.
 */
export function runLevel(level: LevelSpec, program: Program): LevelRun {
	const traces: Trace[] = [];
	for (const [streetIndex, street] of level.streets.entries()) {
		const trace = run(street, program);
		traces.push(trace);
		if (trace.outcome.kind === "failure") {
			return { traces, outcome: trace.outcome, streetIndex };
		}
	}
	const extra = hasTraps(level) && program.length > solutionOf(level).length;
	return {
		traces,
		outcome: extra
			? { kind: "failure", reason: "EXTRA_CARD" }
			: { kind: "success" },
		streetIndex: level.streets.length - 1,
	};
}
