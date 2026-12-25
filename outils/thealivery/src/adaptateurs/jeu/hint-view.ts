// Le coup de pouce, après plusieurs essais ratés : il renvoie d'abord au
// support, puis dit quelles cartes viennent d'être placées.

import { el } from "../navigateur/dom.ts";

export class HintView {
	readonly element = el("p", { class: "tl-hint", hidden: true });

	show(text: string): void {
		this.element.hidden = false;
		this.element.replaceChildren(
			el("strong", {}, ["Relisez la section juste au-dessus. "]),
			text,
		);
	}

	hide(): void {
		this.element.hidden = true;
	}
}
