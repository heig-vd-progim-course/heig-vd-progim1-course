// Monter un niveau dans la page : le valider, puis afficher le jeu, ou le
// message d'erreur à la place si le niveau est invalide. C'est ici que le jeu
// reçoit ses vrais services : l'atlas, la progression et le son.

import { levelErrorMessage } from "../application/level-messages.ts";
import type { LevelSpec } from "../domaine/level.ts";
import type { ProgressStore } from "../application/ports.ts";
import { validateLevel, type RawLevel } from "../domaine/validation.ts";
import { GameView } from "./jeu/game-view.ts";
import { loadAtlas } from "./navigateur/assets.ts";
import { el } from "./navigateur/dom.ts";
import { localProgress } from "./navigateur/progress-store.ts";
import { SoundPlayer } from "./navigateur/sound-player.ts";
import { SpriteSheet } from "./plateau/sprite-sheet.ts";
import { obstacleChooser } from "./plateau/street-objects.ts";
import type { Mounted } from "./residents.ts";

const LOADING_FAILED = "Le jeu n'a pas pu se charger. Rechargez la page.";

/** Un seul lecteur pour la page : le réglage du son vaut pour tous les niveaux. */
const sound = new SoundPlayer();

function showErrors(container: HTMLElement, messages: readonly string[]): void {
	const items = messages.map((message) => el("li", {}, [message]));
	container.replaceChildren(
		el("div", { class: "tl-invalid", role: "alert" }, [el("ul", {}, items)]),
	);
}

/** Un niveau valide : il attend ses images, puis il se joue. */
class PlayableLevel implements Mounted {
	private game: GameView | null = null;
	private left = false;
	private readonly store: ProgressStore;

	constructor(store: ProgressStore) {
		this.store = store;
	}

	/** Le niveau n'est plus affiché, même s'il n'avait pas fini de charger. */
	destroy(): void {
		this.left = true;
		this.game?.destroy();
	}

	async show(
		container: HTMLElement,
		level: LevelSpec,
		grids: readonly string[],
	): Promise<void> {
		try {
			const sheet = new SpriteSheet(await loadAtlas());
			if (!this.left) {
				const services = { sheet, store: this.store, sound };
				this.game = new GameView(level, grids, services);
				container.replaceChildren(this.game.element);
			}
		} catch (error) {
			console.error("Thealivery :", error);
			if (!this.left) {
				showErrors(container, [LOADING_FAILED]);
			}
		}
	}
}

interface MountOptions {
	/** Les identifiants déjà pris par les niveaux précédents de la page. */
	readonly usedIds?: ReadonlySet<string>;
	readonly store?: ProgressStore;
}

/** Remplace le contenu de `container` par le niveau, ou par ses erreurs. */
export function mountLevel(
	container: HTMLElement,
	raw: RawLevel,
	{ usedIds = new Set(), store = localProgress }: MountOptions = {},
): Mounted {
	const id = raw.id?.trim() ?? "";
	const result = validateLevel(raw, {
		usedIds,
		chooseObstacle: (street, position) =>
			obstacleChooser(id, raw.grids[street] ?? "")(position),
	});
	if (result.ok) {
		const playable = new PlayableLevel(store);
		void playable.show(container, result.level, raw.grids);
		return playable;
	}
	const messages = result.errors.map((error) =>
		levelErrorMessage(error, raw.grids.length),
	);
	showErrors(container, messages);
	console.error(
		`Thealivery, niveau ${id || "sans data-id"} :\n${messages.join("\n")}`,
	);
	return { destroy: () => undefined };
}
