// Les zones où vivent les cartes : la tournée, avec une liste par routine, et
// la mise de côté quand le niveau a des pièges.

import type { CardSpec } from "../../domaine/cards.ts";
import { sectionsOf, type Program } from "../../domaine/program.ts";
import { el } from "../navigateur/dom.ts";
import { CardList, type DropSpot, type Point } from "./card-list.ts";

const DRAG_HELP =
	"Glissez une carte par sa poignée. Au clavier : flèches haut et bas pour la déplacer.";
const ASIDE_HELP =
	"Au clavier : Suppr met la carte de côté, Entrée la remet dans la tournée.";

/** Le nœud d'une carte, avec sa position dans la tournée, ou null de côté. */
type Render = (card: CardSpec, index: number | null) => HTMLElement;

export class CardZones {
	readonly element: HTMLElement;
	/** Le cadre des listes, où se dessinent les flèches. */
	readonly wrap: HTMLElement;
	/** Le programme principal, puis une liste par routine. */
	private readonly lists: readonly CardList[];
	private readonly aside: CardList | null;
	private readonly count = el("span", { class: "tl-count" });

	constructor(cards: Program) {
		this.lists = sectionsOf(cards).map(
			({ header }, section) =>
				new CardList({
					place: "program",
					section,
					label: header === null ? "Tournée de Théa" : `Routine ${header.id}`,
					empty: "Glissez des cartes ici.",
				}),
		);
		this.aside = cards.some(({ trap }) => trap)
			? new CardList({
					place: "aside",
					section: null,
					label: "Mise de côté",
					empty: "Glissez ici la carte en trop.",
				})
			: null;
		this.wrap = el(
			"div",
			{ class: "tl-listwrap" },
			this.lists.map(({ element }) => element),
		);
		this.element = el("div", { class: "tl-zones" }, this.sections());
	}

	get hasAside(): boolean {
		return this.aside !== null;
	}

	/** Remplit chaque liste avec les cartes de la tournée. */
	fill(program: Program, aside: Program, render: Render): void {
		sectionsOf(program).forEach(({ header, start, end }, section) => {
			const first = header === null ? start : start - 1;
			const cards = program.slice(first, end);
			this.lists[section]?.fill(
				cards.map((card, k) => render(card, first + k)),
				first,
			);
		});
		this.aside?.fill(aside.map((card) => render(card, null)));
	}

	showCount(count: number): void {
		this.count.textContent = `${String(count)} carte${count > 1 ? "s" : ""}`;
	}

	/** L'identifiant de la carte qui a le focus, s'il y en a une. */
	focusedCard(): string | null {
		const { activeElement } = document;
		return activeElement instanceof HTMLElement &&
			this.element.contains(activeElement)
			? (activeElement.dataset.id ?? null)
			: null;
	}

	/** Le nœud d'une carte, où qu'elle soit. */
	find(id: string): HTMLElement | null {
		return this.element.querySelector<HTMLElement>(
			`.tl-card[data-id="${CSS.escape(id)}"]:not(.tl-ghost)`,
		);
	}

	/** Où tomberait une carte de cette section. */
	spotAt(point: Point, section: number): DropSpot | null {
		for (const list of [...this.lists, this.aside]) {
			const spot = list?.spotAt(point, section) ?? null;
			if (spot !== null) {
				return spot;
			}
		}
		return null;
	}

	private sections(): HTMLElement[] {
		const round = el("section", { class: "tl-zone" }, [
			el("h3", { class: "tl-zone-head" }, [
				el("span", {}, ["Tournée de Théa"]),
				this.count,
			]),
			this.wrap,
			el("p", { class: "tl-help" }, [DRAG_HELP]),
		]);
		if (this.aside === null) {
			return [round];
		}
		const aside = el("section", { class: "tl-zone tl-aside" }, [
			el("h3", { class: "tl-zone-head" }, ["Mise de côté"]),
			this.aside.element,
			el("p", { class: "tl-help" }, [ASIDE_HELP]),
		]);
		return [round, aside];
	}
}
