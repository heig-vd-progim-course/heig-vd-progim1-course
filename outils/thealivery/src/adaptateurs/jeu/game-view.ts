// Un niveau jouable dans la page : les vues, leur place, et le contrôleur qui
// les relie.

import type { ProgressStore, SoundPort } from "../../application/ports.ts";
import { GameSession } from "../../application/session.ts";
import { usesCups, type LevelSpec } from "../../domaine/level.ts";
import { CardsView } from "../cartes/cards-view.ts";
import { el } from "../navigateur/dom.ts";
import { BoardView } from "../plateau/board-view.ts";
import type { SpriteSheet } from "../plateau/sprite-sheet.ts";
import { layoutStreet, widestCells } from "../plateau/street-layout.ts";
import { BubbleView } from "./bubble-view.ts";
import { ControlsView } from "./controls-view.ts";
import { GameController, type GameParts } from "./game-controller.ts";
import { HeadView } from "./head-view.ts";
import { HintView } from "./hint-view.ts";
import { SlateView } from "./slate-view.ts";
import { SoundButton } from "./sound-button.ts";
import { StreetTabs } from "./street-tabs.ts";

/** Ce que la page fournit à chaque niveau. */
export interface GameServices {
	readonly sheet: SpriteSheet;
	readonly store: ProgressStore;
	readonly sound: SoundPort;
}

function boardOf(
	level: LevelSpec,
	grids: readonly string[],
	sheet: SpriteSheet,
): BoardView {
	const widest = widestCells(grids);
	return new BoardView(sheet, level.streets, (index) =>
		layoutStreet(level.id, grids[index] ?? "", widest),
	);
}

/**
 * La mise en page. Les boutons sont entre la bulle et la tournée : on les voit
 * sans faire défiler, même quand la tournée est longue.
 */
function arrange(parts: GameParts, streetCount: number): HTMLElement {
	const { head, tabs, board, slate, bubble, controls, hint, cards } = parts;
	return el("div", { class: "tl-game" }, [
		head.element,
		el("section", { class: "tl-board", "aria-label": "Plateau" }, [
			...(streetCount > 1 ? [tabs.element] : []),
			board.canvas,
			...(slate === null ? [] : [slate.element]),
		]),
		bubble.element,
		controls.element,
		hint.element,
		cards.element,
	]);
}

export class GameView {
	readonly element: HTMLElement;
	private readonly parts: GameParts;
	private readonly soundButton: SoundButton;
	private readonly controller: GameController;

	constructor(
		level: LevelSpec,
		grids: readonly string[],
		{ sheet, store, sound }: GameServices,
	) {
		const session = new GameSession(level, { store });
		this.soundButton = new SoundButton(sound);
		this.parts = {
			head: new HeadView(level.instruction, session.stars),
			tabs: new StreetTabs(level.streets.length, (index) => {
				this.controller.selectStreet(index);
			}),
			board: boardOf(level, grids, sheet),
			slate: usesCups(level) ? new SlateView() : null,
			bubble: new BubbleView(),
			controls: this.createControls(),
			hint: new HintView(),
			cards: new CardsView(session, () => {
				this.controller.restart();
			}),
		};
		this.controller = new GameController(session, this.parts, sound);
		this.element = arrange(this.parts, level.streets.length);
	}

	destroy(): void {
		this.controller.stop();
		this.parts.board.destroy();
		this.parts.cards.destroy();
		this.soundButton.destroy();
	}

	private createControls(): ControlsView {
		return new ControlsView(
			{
				run: () => {
					void this.controller.play(false);
				},
				step: () => {
					void this.controller.play(true);
				},
				shuffle: () => {
					this.controller.shuffle();
				},
			},
			this.soundButton.element,
		);
	}
}
