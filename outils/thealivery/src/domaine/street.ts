// Une rue : la grille des intersections, ce qui s'y trouve, et le départ de Théa.
// Tout est immuable : le moteur ne modifie jamais une rue, il en copie les cases.

export type Direction = "north" | "east" | "south" | "west";

export interface Position {
	readonly row: number;
	readonly col: number;
}

export interface TheaState {
	readonly position: Position;
	readonly direction: Direction;
	/** Les tasses dans la charrette : la variable des niveaux de la séance 03. */
	readonly cups: number;
}

/** Une mare, où Théa nage, ou un trou, où elle tombe. */
export type ObstacleKind = "pond" | "hole";

export type Cell = "free" | ObstacleKind | "house" | "delivered" | "leaves";

export type Cells = readonly (readonly Cell[])[];

/** Le nombre de tasses commandées par chaque maison, 0 si elle n'en dit rien. */
type Orders = readonly (readonly number[])[];

export interface Street {
	readonly rows: number;
	readonly cols: number;
	readonly cells: Cells;
	readonly orders: Orders;
	readonly start: TheaState;
}

const OFFSETS: Readonly<Record<Direction, Position>> = {
	north: { row: -1, col: 0 },
	east: { row: 0, col: 1 },
	south: { row: 1, col: 0 },
	west: { row: 0, col: -1 },
};

const CLOCKWISE: readonly Direction[] = ["north", "east", "south", "west"];

export function turnRight(direction: Direction): Direction {
	return CLOCKWISE[(CLOCKWISE.indexOf(direction) + 1) % 4] ?? direction;
}

export function turnLeft(direction: Direction): Direction {
	return CLOCKWISE[(CLOCKWISE.indexOf(direction) + 3) % 4] ?? direction;
}

/** L'intersection suivante, dans la direction donnée. */
export function ahead(position: Position, direction: Direction): Position {
	const offset = OFFSETS[direction];
	return { row: position.row + offset.row, col: position.col + offset.col };
}

export function isInside(street: Street, position: Position): boolean {
	return (
		position.row >= 0 &&
		position.col >= 0 &&
		position.row < street.rows &&
		position.col < street.cols
	);
}

export function cellAt(cells: Cells, position: Position): Cell {
	return cells[position.row]?.[position.col] ?? "free";
}

export function orderAt(street: Street, position: Position): number {
	return street.orders[position.row]?.[position.col] ?? 0;
}

/** Combien de cases d'une sorte donnée restent dans la grille. */
export function count(cells: Cells, cell: Cell): number {
	return cells.flat().filter((c) => c === cell).length;
}

/** Une copie des cases, où une seule a changé. */
export function withCell(
	cells: Cells,
	position: Position,
	cell: Cell | undefined,
): Cells {
	if (cell === undefined) {
		return cells;
	}
	return cells.map((line, row) =>
		row === position.row
			? line.map((old, col) => (col === position.col ? cell : old))
			: line,
	);
}
