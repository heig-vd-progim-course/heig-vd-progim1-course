// Les boutons du jeu, et le nombre d'essais.

import { button, el, setWaiting } from "../navigateur/dom.ts";

interface Actions {
	readonly run: () => void;
	readonly step: () => void;
	readonly shuffle: () => void;
}

export class ControlsView {
	readonly element: HTMLElement;
	private readonly runButton: HTMLButtonElement;
	private readonly stepButton: HTMLButtonElement;
	private readonly shuffleButton: HTMLButtonElement;
	private readonly attempts = el("span", {
		class: "tl-attempts",
		"aria-live": "polite",
	});

	constructor(actions: Actions, soundButton: HTMLElement) {
		this.runButton = button("Exécuter", "tl-btn", actions.run);
		this.stepButton = button("Pas à pas", "tl-btn", actions.step);
		this.shuffleButton = button(
			"Mélanger/Recommencer",
			"tl-btn",
			actions.shuffle,
		);
		this.element = el("div", { class: "tl-controls" }, [
			this.runButton,
			this.stepButton,
			this.shuffleButton,
			soundButton,
			this.attempts,
		]);
	}

	/** Pendant l'exécution, tout attend ; une tournée vide ne s'exécute pas. */
	update({ running, empty }: { running: boolean; empty: boolean }): void {
		setWaiting(this.runButton, running || empty);
		setWaiting(this.stepButton, running || empty);
		setWaiting(this.shuffleButton, running);
	}

	showAttempts(attempts: number): void {
		this.attempts.textContent = `Essai${attempts > 1 ? "s" : ""} : ${String(attempts)}`;
	}
}
