// Les boutons des rues, pour les niveaux qui en ont plusieurs : la rue
// affichée, et le résultat de chacune.

import { button, el } from "../navigateur/dom.ts";

type StreetResult = "none" | "done" | "fail";

const MARKS: Readonly<Record<StreetResult, string>> = {
	none: "",
	done: " ✓",
	fail: " ✗",
};

const labelOf = (index: number, result: StreetResult): string =>
	`Rue ${String(index + 1)}${MARKS[result]}`;

export class StreetTabs {
	readonly element: HTMLElement;
	private readonly buttons: readonly HTMLButtonElement[];

	constructor(count: number, onSelect: (index: number) => void) {
		this.buttons = Array.from({ length: count }, (_, k) =>
			button(labelOf(k, "none"), "tl-street", () => {
				onSelect(k);
			}),
		);
		this.element = el("div", { class: "tl-streets" }, this.buttons);
		this.select(0);
	}

	select(index: number): void {
		this.buttons.forEach((tab, k) => {
			tab.setAttribute("aria-current", String(k === index));
		});
	}

	mark(index: number, result: StreetResult): void {
		const tab = this.buttons[index];
		if (tab !== undefined) {
			tab.textContent = labelOf(index, result);
		}
	}

	clear(): void {
		this.buttons.forEach((_, k) => {
			this.mark(k, "none");
		});
	}
}
