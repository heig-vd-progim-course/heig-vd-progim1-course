// L'aperçu du bac à sable : le niveau écrit à gauche, jouable tout de suite.

import { readMarkdownLevel } from "../lecture/markdown-reader.ts";
import { mountLevel } from "../mount.ts";
import { el } from "../navigateur/dom.ts";
import { fleetingProgress } from "../navigateur/progress-store.ts";
import type { Mounted } from "../residents.ts";

export class Preview {
	readonly element = el("div", { class: "tl-preview" });
	private game: Mounted | null = null;

	show(text: string): void {
		this.destroy();
		const raw = readMarkdownLevel(text, "bac-a-sable");
		this.game = mountLevel(this.element, raw, {
			store: fleetingProgress(),
		});
	}

	destroy(): void {
		this.game?.destroy();
	}
}
