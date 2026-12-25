// Glisser une carte par sa poignée, à la souris ou au doigt. Une copie de la
// carte suit le pointeur, et un repère montre où elle tomberait.

import type { Place } from "../../domaine/round.ts";
import { el } from "../navigateur/dom.ts";
import type { DropSpot, Point } from "./card-list.ts";

/** Ce que le glisser demande à la vue des cartes. */
export interface DragHost {
	readonly element: HTMLElement;
	canMove(id: string): boolean;
	find(id: string): HTMLElement | null;
	spotAt(point: Point, id: string): DropSpot | null;
	move(id: string, place: Place, index: number): void;
}

/** En dessous de cette distance, c'est un clic, pas un glisser. */
const THRESHOLD = 6;

const pointOf = (event: PointerEvent): Point => ({
	x: event.clientX,
	y: event.clientY,
});

/** La carte glissée : sa copie, le repère, et l'endroit où elle tomberait. */
class Carried {
	private readonly card: HTMLElement;
	private readonly ghost: HTMLElement;
	/** Où la carte est tenue, depuis son coin. */
	private readonly grip: Point;
	private readonly mark = el("li", { class: "tl-mark", "aria-hidden": "true" });

	constructor(card: HTMLElement, layer: HTMLElement, grip: Point) {
		this.card = card;
		this.grip = grip;
		const { width } = card.getBoundingClientRect();
		this.ghost = card.cloneNode(true) as HTMLElement;
		this.ghost.classList.add("tl-ghost");
		this.ghost.style.width = `${String(width)}px`;
		layer.append(this.ghost);
		card.classList.add("tl-dragging");
	}

	/** Suit le pointeur, sans repère : il prend de la place, donc fausse les mesures. */
	moveTo({ x, y }: Point): void {
		this.mark.remove();
		this.ghost.style.left = `${String(x - this.grip.x)}px`;
		this.ghost.style.top = `${String(y - this.grip.y)}px`;
	}

	showMark(spot: DropSpot | null): void {
		spot?.mark(this.mark);
	}

	drop(): void {
		this.ghost.remove();
		this.mark.remove();
		this.card.classList.remove("tl-dragging");
	}
}

interface Drag {
	readonly id: string;
	readonly start: Point;
	/** Où la carte est tenue, depuis son coin. */
	readonly grip: Point;
	/** Null tant que le pointeur n'a pas assez bougé. */
	carried: Carried | null;
	spot: DropSpot | null;
}

export class CardDrag {
	private readonly host: DragHost;
	private drag: Drag | null = null;

	constructor(host: DragHost) {
		this.host = host;
		const { element } = host;
		element.addEventListener("pointerdown", (event) => {
			// Un seul geste à la fois : ni second doigt, ni clic droit
			if (this.drag === null && event.button === 0) {
				this.take(event);
			}
		});
		element.addEventListener("pointermove", (event) => {
			this.follow(pointOf(event));
		});
		element.addEventListener("pointerup", () => {
			this.release();
		});
		// L'appareil reprend le geste, pour faire défiler par exemple
		element.addEventListener("pointercancel", () => {
			this.destroy();
		});
	}

	destroy(): void {
		this.drag?.carried?.drop();
		this.drag = null;
	}

	private take(event: PointerEvent): void {
		const grip = (event.target as Element).closest(".tl-grip");
		const card = grip?.closest<HTMLElement>(".tl-card");
		const id = card?.dataset.id;
		if (!grip || !card || id === undefined || !this.host.canMove(id)) {
			return;
		}
		const start = pointOf(event);
		const { left, top } = card.getBoundingClientRect();
		this.drag = {
			id,
			start,
			grip: { x: start.x - left, y: start.y - top },
			carried: null,
			spot: null,
		};
		// La carte peut être redessinée pendant le geste, pas la liste
		this.host.element.setPointerCapture(event.pointerId);
		event.preventDefault();
	}

	private follow(point: Point): void {
		const { drag } = this;
		if (drag === null) {
			return;
		}
		drag.carried ??= this.lift(drag, point);
		if (drag.carried !== null) {
			drag.carried.moveTo(point);
			drag.spot = this.host.spotAt(point, drag.id);
			drag.carried.showMark(drag.spot);
		}
	}

	/** Soulève la carte, si le pointeur a assez bougé. */
	private lift({ id, start, grip }: Drag, point: Point): Carried | null {
		const distance = Math.hypot(point.x - start.x, point.y - start.y);
		const card = this.host.find(id);
		return distance < THRESHOLD || card === null
			? null
			: new Carried(card, this.host.element, grip);
	}

	private release(): void {
		const { drag } = this;
		this.drag = null;
		drag?.carried?.drop();
		if (drag !== null && drag.spot !== null) {
			this.host.move(drag.id, drag.spot.place, drag.spot.index);
		}
	}
}
