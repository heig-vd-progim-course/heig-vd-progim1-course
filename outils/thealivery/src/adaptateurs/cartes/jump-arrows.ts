// Les flèches des sauts et des appels, dans la marge de la tournée.

import type { Program } from "../../domaine/program.ts";
import { svg } from "../navigateur/dom.ts";

/** Une flèche : elle part d'une hauteur, et arrive à une autre. */
interface Arrow {
	readonly from: number;
	readonly to: number;
	/** Son couloir, pour que deux flèches voisines ne se superposent pas. */
	readonly lane: number;
	readonly color: string;
	/** Vrai pendant le saut : la flèche est plus épaisse. */
	readonly active: boolean;
}

/** Trouve le nœud d'une carte dans la page. */
type FindCard = (id: string) => HTMLElement | null;

const LANE = { first: 8, gap: 13, count: 2 };
/** Le rayon des coins arrondis, en pixels. */
const CORNER = 6;

const middle = (node: HTMLElement): number => {
	const { top, height } = node.getBoundingClientRect();
	return top + height / 2;
};

/** Une commande de tracé SVG, et ses nombres. */
const pathOf = (command: string, ...numbers: number[]): string =>
	[command, ...numbers.map(String)].join(" ");

function drawArrow(arrow: Arrow, right: number): SVGPathElement[] {
	const { from, to, color } = arrow;
	const left = LANE.first + (arrow.lane % LANE.count) * LANE.gap;
	const turn = to > from ? CORNER : -CORNER;
	const line = svg("path", {
		d: [
			pathOf("M", right, from),
			pathOf("H", left + CORNER),
			pathOf("Q", left, from, left, from + turn),
			pathOf("V", to - turn),
			pathOf("Q", left, to, left + CORNER, to),
			pathOf("H", right - CORNER),
		].join(" "),
		fill: "none",
		stroke: color,
		"stroke-width": arrow.active ? 5 : 3,
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
	});
	const head = svg("path", {
		d: [
			pathOf("M", right - 9, to - 6),
			pathOf("L", right, to),
			pathOf("L", right - 9, to + 6),
			"Z",
		].join(" "),
		fill: color,
	});
	return [line, head];
}

export class JumpArrows {
	readonly element = svg("svg", { class: "tl-arrows", "aria-hidden": "true" });
	private readonly colors: ReadonlyMap<string, string>;

	constructor(colors: ReadonlyMap<string, string>) {
		this.colors = colors;
	}

	/** Redessine toutes les flèches. `active` est la carte qui saute. */
	draw(program: Program, active: string | null, find: FindCard): void {
		if (!this.element.isConnected) {
			return;
		}
		const { top, width } = this.element.getBoundingClientRect();
		const ends = program.flatMap(({ id, target }) => {
			// Une carte mise de côté n'est plus dans la tournée : pas de flèche
			const goal = program.find((card) => card.id === target);
			const from = find(id);
			const to = goal === undefined ? null : find(goal.id);
			return from === null || to === null ? [] : [{ id, from, to }];
		});
		this.element.replaceChildren(
			...ends.flatMap(({ id, from, to }, lane) =>
				drawArrow(
					{
						from: middle(from) - top,
						to: middle(to) - top,
						lane,
						color: this.colors.get(id) ?? "",
						active: id === active,
					},
					width - 2,
				),
			),
		);
	}
}
