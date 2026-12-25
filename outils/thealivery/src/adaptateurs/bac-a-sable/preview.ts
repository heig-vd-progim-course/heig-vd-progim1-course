// L'aperçu du bac à sable : le niveau écrit à gauche, jouable tout de suite.

import { readMarkdownLevel } from "../lecture/markdown-reader.ts";
import { mountLevel, type Mounted } from "../mount.ts";
import { el } from "../navigateur/dom.ts";

export class Preview {
	readonly element = el("div", { class: "tl-preview" });
	private game: Mounted | null = null;
	/** Le numéro du dernier texte : un niveau plus ancien est abandonné. */
	private version = 0;

	show(text: string): void {
		this.game?.destroy();
		this.game = null;
		this.version += 1;
		this.mount(text, this.version).catch((error: unknown) => {
			console.error("Thealivery, bac à sable :", error);
		});
	}

	private async mount(text: string, version: number): Promise<void> {
		const raw = readMarkdownLevel(text, "bac-a-sable");
		const game = await mountLevel(this.element, raw);
		if (version === this.version) {
			this.game = game;
		} else {
			game.destroy();
		}
	}
}
