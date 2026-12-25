// Le coup de pouce, après plusieurs essais ratés : il renvoie d'abord au
// support, puis dit quelles cartes viennent d'être placées. Vide, il reste dans la
// page : un lecteur d'écran n'annonce que ce qui change dans une zone présente.

import { el } from "../navigateur/dom.ts";

export class HintView {
	readonly element = el("p", { class: "tl-hint", role: "status" });

	show(text: string): void {
		this.element.replaceChildren(
			el("strong", {}, ["Relisez la section juste au-dessus. "]),
			text,
		);
	}

	hide(): void {
		this.element.replaceChildren();
	}
}
