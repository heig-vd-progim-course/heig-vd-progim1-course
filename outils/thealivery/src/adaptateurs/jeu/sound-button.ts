// Le bouton qui active ou coupe le son, pour toute la page.

import type { SoundPort } from "../../application/ports.ts";
import { button } from "../navigateur/dom.ts";

export class SoundButton {
	readonly element: HTMLButtonElement;
	private readonly sound: SoundPort;
	private readonly unsubscribe: () => void;

	constructor(sound: SoundPort) {
		this.sound = sound;
		this.element = button("", "tl-chip", () => {
			sound.toggle();
			// Un exemple, si le son vient d'être activé
			sound.play("deliver");
		});
		this.unsubscribe = sound.onChange(() => {
			this.render();
		});
		this.render();
	}

	destroy(): void {
		this.unsubscribe();
	}

	private render(): void {
		const { on } = this.sound;
		this.element.setAttribute("aria-pressed", String(on));
		this.element.textContent = on ? "Son activé" : "Son coupé";
	}
}
