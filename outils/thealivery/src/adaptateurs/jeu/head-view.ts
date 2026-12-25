// L'en-tête d'un niveau : la consigne, et les étoiles déjà gagnées.

import { plural } from "../../application/french.ts";
import { el } from "../navigateur/dom.ts";

const MAX_STARS = 3;

export class HeadView {
	readonly element: HTMLElement;
	private readonly stars = el("span", { class: "tl-stars" });

	constructor(instruction: string, stars: number) {
		this.element = el("div", { class: "tl-head" }, [
			el("p", { class: "tl-instruction" }, [instruction]),
			this.stars,
		]);
		this.showStars(stars);
	}

	showStars(stars: number): void {
		this.stars.textContent = "★".repeat(stars) + "☆".repeat(MAX_STARS - stars);
		this.stars.setAttribute(
			"aria-label",
			stars > 0
				? `${plural(stars, "étoile")} sur ${String(MAX_STARS)}`
				: "Pas encore réussi",
		);
	}
}
