// Le déroulement d'une partie (patron Médiateur) : il relie la session,
// l'animateur et les vues, qui ne se connaissent pas entre elles.

import {
	Animator,
	type AnimatorView,
	type PlayResult,
} from "../../application/animator.ts";
import { moodOf } from "../../application/moods.ts";
import type { SoundPort } from "../../application/ports.ts";
import type { Finish, GameSession } from "../../application/session.ts";
import { stepSound } from "../../application/step-sounds.ts";
import { helpSays, theaSays } from "../../application/thea-messages.ts";
import { cardCount } from "../../domaine/program.ts";
import type { Step } from "../../domaine/trace.ts";
import type { CardsView } from "../cartes/cards-view.ts";
import { wait } from "../navigateur/motion.ts";
import type { BoardView } from "../plateau/board-view.ts";
import type { BubbleView } from "./bubble-view.ts";
import type { ControlsView } from "./controls-view.ts";
import type { HeadView } from "./head-view.ts";
import type { HintView } from "./hint-view.ts";
import type { SlateView } from "./slate-view.ts";
import { StepPlayer } from "./step-player.ts";
import type { StreetTabs } from "./street-tabs.ts";

/** Les vues d'un niveau. */
export interface GameParts {
	readonly head: HeadView;
	readonly tabs: StreetTabs;
	readonly board: BoardView;
	/** Seulement pour les niveaux à tasses. */
	readonly slate: SlateView | null;
	readonly bubble: BubbleView;
	readonly controls: ControlsView;
	readonly hint: HintView;
	readonly cards: CardsView;
}

/** Les pauses entre deux rues, en millisecondes. */
const NEXT_STREET_PAUSE = 350;
const STREET_DONE_PAUSE = 500;

export class GameController implements AnimatorView {
	private readonly session: GameSession;
	private readonly parts: GameParts;
	private readonly sound: SoundPort;
	private readonly steps: StepPlayer;
	/** L'exécution en cours, même en pause entre deux pas. */
	private animator: Animator | null = null;
	private running = false;

	constructor(session: GameSession, parts: GameParts, sound: SoundPort) {
		this.session = session;
		this.parts = parts;
		this.sound = sound;
		this.steps = new StepPlayer(parts);
		this.showCups(0);
		this.updateControls();
	}

	stop(): void {
		this.animator?.stop();
	}

	/** Exécuter, ou jouer un seul pas. */
	async play(stepping: boolean): Promise<void> {
		const animator = this.running ? null : (this.animator ?? this.start());
		if (animator === null) {
			return;
		}
		this.animator = animator;
		this.session.resume();
		this.setRunning(true);
		try {
			this.settle(await animator.play(stepping));
		} finally {
			this.setRunning(false);
		}
	}

	/** Mélanger/Recommencer. */
	shuffle(): void {
		if (!this.running) {
			this.session.shuffle();
			this.restart();
			this.parts.bubble.reset();
		}
	}

	/** Affiche une rue choisie par la personne. */
	selectStreet(index: number): void {
		if (this.animator === null) {
			this.display(index);
		}
	}

	/**
	 * La tournée a changé : une exécution en pause n'a plus de sens. Théa revient
	 * à son départ, sur la première rue.
	 */
	restart(): void {
		const { tabs, cards } = this.parts;
		this.stop();
		this.animator = null;
		tabs.clear();
		this.display(0);
		cards.clearHighlights();
		this.updateControls();
	}

	async showStreet(index: number): Promise<void> {
		this.display(index);
		await wait(index === 0 ? 0 : NEXT_STREET_PAUSE);
	}

	async playStep(step: Step): Promise<void> {
		const { program } = this.session;
		const jumping = step.jumped ? program[step.cardIndex] : undefined;
		this.parts.cards.setCurrent(step.cardIndex, jumping?.id ?? null);
		const sound = stepSound(step.event);
		if (sound !== null) {
			this.sound.play(sound);
		}
		await this.steps.play(step, program);
	}

	async streetDone(index: number): Promise<void> {
		const { tabs, bubble } = this.parts;
		tabs.mark(index, "done");
		bubble.say(
			`Rue ${String(index + 1)} livrée. Rue suivante.`,
			"win",
			"happy",
		);
		await wait(STREET_DONE_PAUSE);
	}

	/** L'animation vient de s'arrêter : à la fin, ou entre deux pas. */
	private settle(result: PlayResult): void {
		if (result === "done") {
			this.animator = null;
			this.finish();
		} else {
			this.session.pause();
		}
	}

	private start(): Animator | null {
		const run = this.session.start();
		if (run === null) {
			return null;
		}
		const { tabs, cards, bubble } = this.parts;
		tabs.clear();
		cards.setFailed(null);
		bubble.say("C'est parti.", "neutral", "ready");
		return new Animator(run, this);
	}

	private display(index: number): void {
		const { board, tabs } = this.parts;
		board.show(index);
		tabs.select(index);
		this.showCups(index);
	}

	/** Les tasses au départ d'une rue. */
	private showCups(index: number): void {
		const { start } = this.session.level.streets[index] ?? {};
		this.parts.slate?.show(start?.cups ?? 0);
	}

	private setRunning(running: boolean): void {
		this.running = running;
		this.updateControls();
	}

	private updateControls(): void {
		const { controls, cards, tabs } = this.parts;
		const { running } = this;
		controls.update({ running, empty: cardCount(this.session.program) === 0 });
		cards.setDisabled(running);
		tabs.setDisabled(this.animator !== null);
	}

	private finish(): void {
		const result = this.session.finish();
		if (result === null) {
			return;
		}
		this.parts.cards.clearHighlights();
		if (result.stars === null) {
			this.fail(result);
		} else {
			this.celebrate(result, result.stars);
		}
		this.parts.controls.showAttempts(result.attempts);
	}

	private celebrate({ outcome, streetIndex }: Finish, stars: number): void {
		const { board, tabs, bubble, hint, head } = this.parts;
		const text = `${theaSays(outcome)} ${"★".repeat(stars)}`;
		tabs.mark(streetIndex, "done");
		// Le cœur de la maison livrée suffit : pas d'émotion de plus sur le plateau
		board.thea.setMood(null);
		bubble.say(text, "win", moodOf(outcome));
		this.sound.play("success");
		hint.hide();
		head.showStars(this.session.stars);
	}

	private fail({ outcome, streetIndex, helped, failedCard }: Finish): void {
		const { board, tabs, bubble, cards } = this.parts;
		const mood = moodOf(outcome);
		const streets = this.session.level.streets.length;
		tabs.mark(streetIndex, "fail");
		board.thea.setMood(mood);
		bubble.say(theaSays(outcome, streetIndex, streets), "fail", mood);
		this.sound.play("fail");
		if (helped) {
			this.help();
		} else {
			cards.setFailed(failedCard);
		}
	}

	/** L'aide vient de placer des cartes. */
	private help(): void {
		this.sound.play("help");
		this.parts.hint.show(helpSays(this.session.locked));
		this.parts.cards.render();
	}
}
