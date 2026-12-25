// La tournée de Théa : les cartes numérotées, une liste par routine, la zone
// « Mise de côté », les flèches des sauts et des appels. On déplace une carte
// par sa poignée (souris, doigt) ou au clavier, sans jamais la sortir de sa
// routine. Indépendant de parsons.js (voir l'ADR 0010).

import type { GameSession } from "../../application/session.ts";
import type { CardSpec } from "../../domaine/cards.ts";
import { cardCount, cardNumbers } from "../../domaine/program.ts";
import type { Place } from "../../domaine/round.ts";
import { CardDrag, type DragHost } from "./card-drag.ts";
import { moveForKey, type CardPosition } from "./card-keys.ts";
import type { DropSpot, Point } from "./card-list.ts";
import { jumpColors, targetLabel } from "./card-looks.ts";
import { cardNode } from "./card-node.ts";
import { CardZones } from "./card-zones.ts";
import { JumpArrows } from "./jump-arrows.ts";

/** Les cartes mises en évidence, par leur position dans la tournée. */
interface Highlights {
	readonly current: number | null;
	readonly failed: number | null;
	/** La carte qui saute : sa flèche est plus épaisse. */
	readonly activeJump: string | null;
}

const NO_HIGHLIGHT: Highlights = {
	current: null,
	failed: null,
	activeJump: null,
};

/** La carte qui a le focus quand une touche est pressée. */
function cardIdOf({ target }: KeyboardEvent): string | undefined {
	return (target as Element).closest<HTMLElement>(".tl-card")?.dataset.id;
}

export class CardsView implements DragHost {
	private readonly session: GameSession;
	private readonly zones: CardZones;
	private readonly arrows: JumpArrows | null;
	private readonly colors: ReadonlyMap<string, string>;
	private readonly drag: CardDrag;
	private readonly onChange: () => void;
	private readonly resize: ResizeObserver;
	private disabled = false;
	private highlights = NO_HIGHLIGHT;

	/** `onChange` est appelé quand la personne a modifié la tournée. */
	constructor(session: GameSession, onChange: () => void) {
		this.session = session;
		this.onChange = onChange;
		this.zones = new CardZones(session.level.cards);
		this.colors = jumpColors(session.level.cards);
		this.arrows = this.createArrows();
		this.drag = new CardDrag(this);
		this.element.addEventListener("keydown", (event) => {
			this.pressKey(event);
		});
		this.resize = new ResizeObserver(() => {
			this.drawArrows();
		});
		this.resize.observe(this.element);
		this.render();
	}

	get element(): HTMLElement {
		return this.zones.element;
	}

	destroy(): void {
		this.resize.disconnect();
		this.drag.destroy();
	}

	setDisabled(disabled: boolean): void {
		this.disabled = disabled;
		this.element.classList.toggle("tl-disabled", disabled);
	}

	/** Met en évidence la carte exécutée, et sa flèche si elle saute. */
	setCurrent(index: number, activeJump: string | null): void {
		this.highlight({ current: index, activeJump });
	}

	setFailed(index: number | null): void {
		this.highlight({ failed: index });
	}

	clearHighlights(): void {
		this.highlight(NO_HIGHLIGHT);
	}

	canMove(id: string): boolean {
		return !this.disabled && !this.session.isFixed(id);
	}

	find(id: string): HTMLElement | null {
		return this.zones.find(id);
	}

	spotAt(point: Point, id: string): DropSpot | null {
		return this.zones.spotAt(point, this.session.sectionOf(id));
	}

	move(id: string, place: Place, index: number): void {
		if (this.session.move(id, place, index)) {
			this.onChange();
			const card = this.find(id);
			card?.focus({ preventScroll: true });
			// La carte a pu sortir de l'écran en se déplaçant
			card?.scrollIntoView({ block: "nearest" });
		}
	}

	render(): void {
		const { program, aside } = this.session;
		const numbers = cardNumbers(program);
		const focused = this.zones.focusedCard();
		this.zones.fill(program, aside, (card, index) =>
			this.renderCard(card, index, numbers),
		);
		// Redessiner la carte qui a le focus le ferait perdre
		if (focused !== null) {
			this.find(focused)?.focus({ preventScroll: true });
		}
		this.zones.showCount(cardCount(program));
		requestAnimationFrame(() => {
			this.drawArrows();
		});
	}

	/** Les flèches, seulement si une carte saute. */
	private createArrows(): JumpArrows | null {
		const { wrap } = this.zones;
		if (this.colors.size === 0) {
			wrap.classList.add("tl-nojumps");
			return null;
		}
		const arrows = new JumpArrows(this.colors);
		wrap.prepend(arrows.element);
		return arrows;
	}

	private highlight(change: Partial<Highlights>): void {
		this.highlights = { ...this.highlights, ...change };
		this.render();
	}

	private renderCard(
		card: CardSpec,
		index: number | null,
		numbers: readonly (number | null)[],
	): HTMLElement {
		const { current, failed } = this.highlights;
		return cardNode({
			card,
			number: index === null ? null : (numbers[index] ?? null),
			target: targetLabel(card, this.session.program),
			color: this.colors.get(card.id) ?? null,
			locked: this.session.isFixed(card.id),
			current: index !== null && index === current,
			failed: index !== null && index === failed,
		});
	}

	private drawArrows(): void {
		this.arrows?.draw(this.session.program, this.highlights.activeJump, (id) =>
			this.find(id),
		);
	}

	private pressKey(event: KeyboardEvent): void {
		const id = cardIdOf(event);
		if (id === undefined || this.disabled) {
			return;
		}
		const move = moveForKey(event.key, this.positionOf(id));
		if (move !== null) {
			event.preventDefault();
			this.move(id, move.place, move.index);
		}
	}

	private positionOf(id: string): CardPosition {
		const { program, aside } = this.session;
		const index = program.findIndex((card) => card.id === id);
		return {
			index: index < 0 ? null : index,
			programSize: program.length,
			asideSize: aside.length,
			hasAside: this.zones.hasAside,
		};
	}
}
