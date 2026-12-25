// L'ardoise : les tasses dans la charrette, pour les niveaux à tasses. Elle est
// à côté du plateau, comme une variable qu'on suit pendant l'exécution.

import { plural } from "../../application/french.ts";
import { el, replay } from "../navigateur/dom.ts";

export class SlateView {
	readonly element = el("p", { class: "tl-slate", "aria-live": "polite" });

	show(cups: number): void {
		this.element.textContent = `Charrette : ${plural(cups, "tasse")}`;
	}

	/** La carte vient de changer la valeur : l'ardoise le montre. */
	change(cups: number): void {
		this.show(cups);
		replay(this.element, "tl-changed");
	}
}
