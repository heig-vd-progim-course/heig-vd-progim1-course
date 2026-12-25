// Une rue décrite en mots, pour une personne qui ne voit pas le plateau : elle
// doit pouvoir composer la tournée avec cette seule description.

import {
	orderAt,
	type Cell,
	type Direction,
	type Position,
	type Street,
} from "../domaine/street.ts";
import { plural } from "./french.ts";

const DIRECTIONS: Readonly<Record<Direction, string>> = {
	north: "le haut",
	east: "la droite",
	south: "le bas",
	west: "la gauche",
};

/** Ce qui se décrit, dans l'ordre où on en parle. */
const THINGS: readonly (readonly [Cell, string, string])[] = [
	["house", "Maison", "Maisons"],
	["leaves", "Feuilles", "Feuilles"],
	["pond", "Mare", "Mares"],
	["hole", "Trou", "Trous"],
];

const place = ({ row, col }: Position): string =>
	`ligne ${String(row + 1)}, colonne ${String(col + 1)}`;

function placesOf({ cells }: Street, wanted: Cell): Position[] {
	return cells.flatMap((line, row) =>
		line.flatMap((cell, col) => (cell === wanted ? [{ row, col }] : [])),
	);
}

/** Où est une chose, et pour une maison, ce qu'elle commande. */
function locate(street: Street, position: Position): string {
	const cups = orderAt(street, position);
	const order = cups > 0 ? `, commande de ${plural(cups, "tasse")}` : "";
	return place(position) + order;
}

/** La rue au départ : sa taille, Théa, puis tout ce qu'elle peut rencontrer. */
export function describeStreet(street: Street, index: number): string {
	const { rows, cols, start } = street;
	const things = THINGS.flatMap(([cell, one, many]) => {
		const places = placesOf(street, cell);
		const list = places.map((position) => locate(street, position));
		return list.length === 0
			? []
			: [`${list.length === 1 ? one : many} : ${list.join(" ; ")}.`];
	});
	return [
		`Rue ${String(index + 1)} : ${plural(rows, "ligne")}, ${plural(cols, "colonne")}.`,
		`Théa : ${place(start.position)}, tournée vers ${DIRECTIONS[start.direction]}.`,
		...things,
	].join(" ");
}
