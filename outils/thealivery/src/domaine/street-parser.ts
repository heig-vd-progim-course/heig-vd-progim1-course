// La lecture d'une grille écrite dans un niveau, une ligne par rangée.

import type {
	Cell,
	Direction,
	ObstacleKind,
	Position,
	Street,
	TheaState,
} from "./street.ts";

/** Choisit la sorte d'un obstacle `~`. C'est le rendu qui en décide. */
export type ObstacleChooser = (position: Position) => ObstacleKind;

export type GridError =
	| { readonly code: "EMPTY_GRID" }
	| {
			readonly code: "UNKNOWN_SYMBOL";
			readonly symbol: string;
			readonly line: number;
	  }
	| {
			readonly code: "ROW_LENGTH";
			readonly line: number;
			readonly found: number;
			readonly expected: number;
	  }
	| { readonly code: "THEA_COUNT"; readonly found: number };

type ParseStreetResult =
	| { readonly ok: true; readonly street: Street }
	| { readonly ok: false; readonly errors: readonly GridError[] };

type Grid = readonly (readonly string[])[];

const THEA: ReadonlyMap<string, Direction> = new Map([
	["T^", "north"],
	["T>", "east"],
	["Tv", "south"],
	["T<", "west"],
]);

const OBSTACLE = "~";
const SYMBOLS: ReadonlyMap<string, Cell> = new Map([
	[".", "free"],
	["M", "house"],
	["f", "leaves"],
]);

/** Une maison qui commande des tasses : M1 à M9. */
const ORDER = /^M([1-9])$/u;

/** Les symboles d'une grille, espaces normalisés, lignes vides ignorées. */
export function gridRows(text: string): string[][] {
	return text
		.split("\n")
		.map((line) => line.trim())
		.filter((line) => line !== "")
		.map((line) => line.split(/\s+/u));
}

const isKnown = (symbol: string): boolean =>
	THEA.has(symbol) ||
	SYMBOLS.has(symbol) ||
	symbol === OBSTACLE ||
	ORDER.test(symbol);

/** Les erreurs d'une ligne : sa longueur, puis chaque symbole inconnu. */
function rowErrors(
	row: readonly string[],
	line: number,
	expected: number,
): GridError[] {
	const found = row.length;
	return [
		...(found === expected
			? []
			: [{ code: "ROW_LENGTH", line, found, expected } as const]),
		...row
			.filter((symbol) => !isKnown(symbol))
			.map((symbol) => ({ code: "UNKNOWN_SYMBOL", symbol, line }) as const),
	];
}

/** Chaque Théa de la grille, avec sa direction. */
function findTheas(grid: Grid): TheaState[] {
	return grid.flatMap((symbols, row) =>
		symbols.flatMap((symbol, col) => {
			const direction = THEA.get(symbol);
			return direction === undefined
				? []
				: [{ position: { row, col }, direction, cups: 0 }];
		}),
	);
}

function readCell(symbol: string): Cell {
	return ORDER.test(symbol) ? "house" : (SYMBOLS.get(symbol) ?? "free");
}

/** Les erreurs d'une grille : ses lignes, puis le nombre de Théas. */
function gridErrors(grid: Grid, theas: number): GridError[] {
	const cols = grid[0]?.length;
	if (cols === undefined) {
		return [{ code: "EMPTY_GRID" }];
	}
	return [
		...grid.flatMap((row, r) => rowErrors(row, r + 1, cols)),
		...(theas === 1 ? [] : [{ code: "THEA_COUNT", found: theas } as const]),
	];
}

/** Une valeur par case, calculée à partir de son symbole. */
function mapGrid<T>(
	grid: Grid,
	read: (symbol: string, position: Position) => T,
): T[][] {
	return grid.map((symbols, row) =>
		symbols.map((symbol, col) => read(symbol, { row, col })),
	);
}

/**
 * Lit une grille écrite dans le format des niveaux : une ligne par rangée,
 * des cases séparées par des espaces. Rend toutes les erreurs trouvées, pour
 * que l'enseignant les corrige en une fois.
 */
export function parseStreet(
	text: string,
	chooseObstacle: ObstacleChooser = () => "pond",
): ParseStreetResult {
	const grid = gridRows(text);
	const theas = findTheas(grid);
	const [start] = theas;
	const errors = gridErrors(grid, theas.length);
	if (errors.length > 0 || start === undefined) {
		return { ok: false, errors };
	}
	const street: Street = {
		rows: grid.length,
		cols: grid[0]?.length ?? 0,
		cells: mapGrid(grid, (symbol, position) =>
			symbol === OBSTACLE ? chooseObstacle(position) : readCell(symbol),
		),
		orders: mapGrid(grid, (symbol) => Number(ORDER.exec(symbol)?.[1] ?? 0)),
		start,
	};
	return { ok: true, street };
}
