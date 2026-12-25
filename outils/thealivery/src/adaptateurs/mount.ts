// Monter un niveau dans la page : le valider, puis afficher le jeu, ou le
// message d'erreur à la place si le niveau est invalide. C'est ici que le jeu
// reçoit ses vrais services : l'atlas, la progression et le son.

import { levelErrorMessage } from "../application/level-messages.ts";
import { validateLevel, type RawLevel } from "../domaine/validation.ts";
import { GameView } from "./jeu/game-view.ts";
import { loadAtlas } from "./navigateur/assets.ts";
import { el } from "./navigateur/dom.ts";
import { localProgress } from "./navigateur/progress-store.ts";
import { SoundPlayer } from "./navigateur/sound-player.ts";
import { SpriteSheet } from "./plateau/sprite-sheet.ts";
import { obstacleChooser } from "./plateau/street-objects.ts";

export interface Mounted {
	destroy(): void;
}

/** Un seul lecteur pour la page : le réglage du son vaut pour tous les niveaux. */
const sound = new SoundPlayer();

function errorBox(messages: readonly string[]): HTMLElement {
	return el("div", { class: "tl-invalid", role: "alert" }, [
		el(
			"ul",
			{},
			messages.map((message) => el("li", {}, [message])),
		),
	]);
}

/** Remplace le contenu de `container` par le niveau, ou par ses erreurs. */
export async function mountLevel(
	container: HTMLElement,
	raw: RawLevel,
	usedIds: ReadonlySet<string> = new Set(),
): Promise<Mounted> {
	const id = raw.id ?? "";
	const result = validateLevel(raw, {
		usedIds,
		chooseObstacle: (street, position) =>
			obstacleChooser(id, raw.grids[street] ?? "")(position),
	});
	if (!result.ok) {
		const messages = result.errors.map((error) =>
			levelErrorMessage(error, raw.grids.length),
		);
		container.replaceChildren(errorBox(messages));
		console.error(
			`Thealivery, niveau ${id || "sans data-id"} :\n${messages.join("\n")}`,
		);
		return { destroy: () => undefined };
	}
	const game = new GameView(result.level, raw.grids, {
		sheet: new SpriteSheet(await loadAtlas()),
		store: localProgress,
		sound,
	});
	container.replaceChildren(game.element);
	return game;
}
