// L'animateur rejoue une exécution déjà calculée, étape par étape. Il ne
// décide de rien : il appelle la vue pour chaque étape, et sait s'arrêter
// après une seule (Pas à pas) ou être interrompu.

import type { LevelRun, Step, Trace } from "../domaine/trace.ts";

export interface AnimatorView {
	/** Affiche une rue, Théa à son départ. */
	showStreet(index: number): Promise<void>;
	/** Anime une étape : déplacement, chute, message. */
	playStep(step: Step, street: number): Promise<void>;
	/** Une rue réussie, et il en reste d'autres. */
	streetDone(index: number): Promise<void>;
}

type PlayResult = "paused" | "done" | "stopped";

export class Animator {
	private readonly traces: readonly Trace[];
	private readonly view: AnimatorView;
	private street = 0;
	/** La prochaine étape à jouer, dans la rue courante. */
	private next = 0;
	private shown = -1;
	private stopped = false;
	private busy = false;

	constructor(run: LevelRun, view: AnimatorView) {
		this.traces = run.traces;
		this.view = view;
	}

	/** Interrompt l'animation au plus tôt, sans rien jouer de plus. */
	stop(): void {
		this.stopped = true;
	}

	/**
	 * Joue jusqu'à la fin, ou une seule étape si `stepping`. Rend « done »
	 * quand toute la trace a été jouée.
	 */
	async play(stepping = false): Promise<PlayResult> {
		if (this.busy) {
			return "paused";
		}
		this.busy = true;
		try {
			return await this.loop(stepping);
		} finally {
			this.busy = false;
		}
	}

	private async loop(stepping: boolean): Promise<PlayResult> {
		while (!this.stopped) {
			await this.showStreet();
			const played = await this.playNext();
			if (this.isStopped()) {
				break;
			}
			const last = this.isLastStep();
			await this.leaveStreet();
			if (last) {
				return "done";
			}
			if (stepping && played) {
				return "paused";
			}
		}
		return "stopped";
	}

	/** Relu après chaque attente : `stop` a pu être appelé entre-temps. */
	private isStopped(): boolean {
		return this.stopped;
	}

	private get steps(): readonly Step[] {
		return this.traces[this.street]?.steps ?? [];
	}

	private get inLastStreet(): boolean {
		return this.street >= this.traces.length - 1;
	}

	private isLastStep(): boolean {
		return this.inLastStreet && this.next >= this.steps.length;
	}

	private async showStreet(): Promise<void> {
		if (this.shown !== this.street) {
			this.shown = this.street;
			await this.view.showStreet(this.street);
		}
	}

	/** Joue l'étape suivante. Rend faux s'il n'y en a plus dans cette rue. */
	private async playNext(): Promise<boolean> {
		const step = this.steps[this.next];
		if (step === undefined) {
			return false;
		}
		await this.view.playStep(step, this.street);
		this.next += 1;
		return true;
	}

	/** Passe à la rue suivante quand la rue courante est entièrement jouée. */
	private async leaveStreet(): Promise<void> {
		if (this.next >= this.steps.length && !this.inLastStreet) {
			await this.view.streetDone(this.street);
			this.street += 1;
			this.next = 0;
		}
	}
}
