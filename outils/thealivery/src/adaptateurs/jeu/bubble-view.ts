// La bulle de Théa : son portrait, son émotion du moment, et ce qu'elle dit.
// La région est annoncée par les lecteurs d'écran à chaque changement.

import type { Mood } from "../../application/moods.ts";
import { vendorUrl } from "../navigateur/assets.ts";
import { el, replay } from "../navigateur/dom.ts";

type Tone = "neutral" | "win" | "fail";

const READY_TEXT =
	"Je suis prête. Remettez ma tournée dans l'ordre, puis Exécuter.";

export class BubbleView {
	readonly element: HTMLElement;
	private readonly mood = el("img", { class: "tl-mood", alt: "" });
	private readonly face: HTMLElement;
	private readonly text = el("div", { class: "tl-say" });

	constructor() {
		const src = vendorUrl("ui/faceset.png");
		this.face = el("div", { class: "tl-face", "aria-hidden": "true" }, [
			el("img", { src, alt: "", class: "tl-portrait" }),
			this.mood,
		]);
		this.element = el("div", { class: "tl-bubble", "aria-live": "polite" }, [
			this.face,
			this.text,
		]);
		this.reset();
	}

	say(text: string, tone: Tone, mood: Mood | null): void {
		this.element.dataset.tone = tone;
		this.text.textContent = text;
		this.mood.hidden = mood === null;
		if (mood !== null) {
			this.mood.src = vendorUrl(`ui/mood-${mood}.png`);
		}
		// Un sursaut du portrait quand Théa échoue
		if (tone === "fail") {
			replay(this.face, "tl-shake");
		} else {
			this.face.classList.remove("tl-shake");
		}
	}

	/** La phrase du début. */
	reset(): void {
		this.say(READY_TEXT, "neutral", "ready");
	}
}
