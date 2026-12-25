// Une liste de cartes : le programme principal, une routine, ou la mise de
// côté. Elle sait où une carte glissée tomberait.

import type { Place } from "../../domaine/round.ts";
import { el } from "../navigateur/dom.ts";

export interface Point {
	readonly x: number;
	readonly y: number;
}

/** Où tomberait une carte glissée. */
export interface DropSpot {
	readonly place: Place;
	readonly index: number;
	/** Dessine un repère à cet endroit. */
	mark(node: HTMLElement): void;
}

interface ListOptions {
	readonly place: Place;
	/** La seule section accueillie, ou null pour les accueillir toutes. */
	readonly section: number | null;
	readonly label: string;
	/** Ce que dit la liste quand elle est vide. */
	readonly empty: string;
}

/** La marge autour d'une liste où une carte est encore acceptée, en pixels. */
const REACH = { x: { before: 60, after: 30 }, y: 30 };

export class CardList {
	readonly element: HTMLOListElement;
	private readonly place: Place;
	private readonly section: number | null;
	/** La position de sa première carte dans la tournée. */
	private offset = 0;

	constructor({ place, section, label, empty }: ListOptions) {
		this.place = place;
		this.section = section;
		const isRoutine = section !== null && section > 0;
		this.element = el("ol", {
			class: isRoutine ? "tl-cards tl-routine" : "tl-cards",
			"data-zone": place,
			...(section === null ? {} : { "data-home": section }),
			"data-empty": empty,
			"aria-label": label,
		});
	}

	fill(cards: readonly HTMLElement[], offset = 0): void {
		this.offset = offset;
		this.element.replaceChildren(...cards);
	}

	/** Où tomberait une carte de cette section, ou null si c'est trop loin. */
	spotAt(point: Point, section: number): DropSpot | null {
		const accepts = this.section === null || this.section === section;
		if (!accepts || !this.isNear(point)) {
			return null;
		}
		const all = [...this.element.querySelectorAll<HTMLElement>(".tl-card")];
		const next = all.find(
			(card) => !card.classList.contains("tl-dragging") && isAbove(point, card),
		);
		return {
			place: this.place,
			index:
				this.offset + (next === undefined ? all.length : all.indexOf(next)),
			mark: (node) => {
				this.element.insertBefore(node, next ?? null);
			},
		};
	}

	private isNear({ x, y }: Point): boolean {
		const box = this.element.getBoundingClientRect();
		return (
			y >= box.top - REACH.y &&
			y <= box.bottom + REACH.y &&
			x >= box.left - REACH.x.before &&
			x <= box.right + REACH.x.after
		);
	}
}

/** Vrai si le point est au-dessus du milieu de la carte. */
function isAbove({ y }: Point, card: HTMLElement): boolean {
	const { top, height } = card.getBoundingClientRect();
	return y < top + height / 2;
}
