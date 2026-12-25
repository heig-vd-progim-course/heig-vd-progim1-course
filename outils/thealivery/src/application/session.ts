// Une partie : les essais, l'aide et les étoiles. La session est une petite
// machine à états : elle refuse toute action qui n'a pas de sens dans l'état
// courant (déplacer une carte pendant l'exécution, par exemple). Les règles de
// la tournée sont dans `Round` ; la session dit seulement quand y toucher.

import { runLevel } from "../domaine/engine.ts";
import type { LevelSpec } from "../domaine/level.ts";
import { cardCount, type Program } from "../domaine/program.ts";
import { Round, type Place } from "../domaine/round.ts";
import type { Draw } from "../domaine/shuffle.ts";
import { failedCardOf, type LevelRun, type Outcome } from "../domaine/trace.ts";
import type { ProgressStore } from "./ports.ts";

type SessionState =
	| { readonly name: "preparation" }
	| { readonly name: "running"; readonly run: LevelRun };

export interface Finish {
	readonly outcome: Outcome;
	readonly streetIndex: number;
	readonly attempts: number;
	/** Les étoiles gagnées, s'il y a réussite. */
	readonly stars: number | null;
	/** Vrai si l'aide vient de verrouiller une carte de plus. */
	readonly helped: boolean;
	/** La carte fautive, par sa position dans la tournée. */
	readonly failedCard: number | null;
}

/** À partir de cet essai raté, l'aide place une carte de plus par échec. */
const HELP_AFTER = 3;
const PREPARATION: SessionState = { name: "preparation" };

export function starsFor(attempts: number, helped: boolean): number {
	if (attempts === 1) {
		return 3;
	}
	return attempts <= HELP_AFTER && !helped ? 2 : 1;
}

export class GameSession {
	readonly level: LevelSpec;
	private readonly random: Draw;
	private readonly store: ProgressStore | null;
	private round: Round;
	private current: SessionState = PREPARATION;
	private tries = 0;

	constructor(
		level: LevelSpec,
		options: { random?: Draw; store?: ProgressStore } = {},
	) {
		this.level = level;
		this.random = options.random ?? Math.random;
		this.store = options.store ?? null;
		this.round = Round.deal(level, this.random);
	}

	get program(): Program {
		return this.round.program;
	}
	get aside(): Program {
		return this.round.aside;
	}
	get state(): SessionState["name"] {
		return this.current.name;
	}
	get attempts(): number {
		return this.tries;
	}
	/** Le nombre de cartes placées par l'aide. */
	get locked(): number {
		return this.round.locked.size;
	}
	get stars(): number {
		return this.store?.getStars(this.level.id) ?? 0;
	}

	/** Une carte qu'on ne déplace pas : placée par l'aide, ou un en-tête. */
	isLocked(id: string): boolean {
		return this.round.isFixed(id);
	}

	/** La section d'une carte : 0 pour le programme principal, puis une par routine. */
	sectionOf(id: string): number {
		return this.round.sectionOf(id);
	}

	/** Déplace une carte. Rend faux si elle ne peut pas bouger. */
	move(id: string, place: Place, index: number): boolean {
		const moved =
			this.state === "preparation" ? this.round.move(id, place, index) : null;
		this.round = moved ?? this.round;
		return moved !== null;
	}

	/** Mélanger/Recommencer : dans chaque section, les cartes libres mélangées. */
	shuffle(): void {
		if (this.state === "preparation") {
			this.round = this.round.shuffle(this.random);
		}
	}

	/** Exécuter : calcule toute l'exécution d'un coup, que la vue animera. */
	start(): LevelRun | null {
		if (this.state !== "preparation" || cardCount(this.program) === 0) {
			return null;
		}
		const run = runLevel(this.level, this.program);
		this.current = { name: "running", run };
		return run;
	}

	/** La tournée est modifiée pendant une pause : l'essai ne compte pas. */
	cancel(): void {
		this.current = PREPARATION;
	}

	/** Fin de l'animation : l'essai est compté, l'aide et les étoiles suivent. */
	finish(): Finish | null {
		if (this.current.name !== "running") {
			return null;
		}
		const { outcome, streetIndex } = this.current.run;
		this.current = PREPARATION;
		this.tries += 1;
		const won = outcome.kind === "success";
		return {
			outcome,
			streetIndex,
			attempts: this.tries,
			stars: won ? this.reward() : null,
			helped: !won && this.help(),
			failedCard: failedCardOf(outcome),
		};
	}

	/** Les étoiles de cet essai ; seul un meilleur score est mémorisé. */
	private reward(): number {
		const stars = starsFor(this.tries, this.locked > 0);
		if (stars > this.stars) {
			this.store?.setStars(this.level.id, stars);
		}
		return stars;
	}

	/** Une carte de plus à chaque échec, à partir du troisième. */
	private help(): boolean {
		const cards = this.tries - HELP_AFTER + 1;
		const helped = cards > 0 ? this.round.lockFirst(cards) : null;
		this.round = helped ?? this.round;
		return helped !== null;
	}
}
