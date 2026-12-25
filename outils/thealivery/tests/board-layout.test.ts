import { describe, expect, it } from "vitest";
import { gridRows } from "../src/domaine/street-parser.ts";
import {
	CELL,
	HOUSE_SHIFT,
	MARGIN,
	TILE,
	cellCenter,
} from "../src/adaptateurs/plateau/geometry.ts";
import {
	layoutStreet,
	widestCells,
} from "../src/adaptateurs/plateau/street-layout.ts";
import {
	obstacleChooser,
	placeObjects,
} from "../src/adaptateurs/plateau/street-objects.ts";

describe("layoutStreet", () => {
	it("donne à chaque case 3 x 3 tuiles, avec une case de marge", () => {
		const layout = layoutStreet("s01", "T> . . M");
		expect(layout.width).toBe((2 * 4 - 1 + 2 * MARGIN) * CELL * TILE);
		expect(layout.height).toBe((1 + 2 * MARGIN) * CELL * TILE);
	});

	it("élargit une rue à la largeur commune du niveau", () => {
		const grids = ["T> . . M", "T> . . . . M"];
		expect(widestCells(grids)).toBe(13);
		expect(layoutStreet("s07", grids[0] ?? "", widestCells(grids)).width).toBe(
			13 * CELL * TILE,
		);
	});

	it("rend la même mise en page pour le même niveau, quels que soient les espaces", () => {
		expect(layoutStreet("s01", "T>  .  M")).toEqual(
			layoutStreet("s01", "T> . M"),
		);
	});

	it("change de décor avec l'identifiant du niveau", () => {
		expect(layoutStreet("a", "T> . M").background).not.toEqual(
			layoutStreet("b", "T> . M").background,
		);
	});

	it("dessine une maison sur chaque M et un obstacle sur chaque ~", () => {
		const layout = layoutStreet("s03", "T> ~ M");
		const objects = layout.background.filter(
			(op) =>
				op.sprite.startsWith("house-") ||
				op.sprite === "pond" ||
				op.sprite === "hole",
		);
		expect(objects).toHaveLength(2);
	});

	it("remonte la maison de deux tuiles, avec sa dalle au centre de l'intersection", () => {
		const layout = layoutStreet("s01", "T> . M");
		const house = layout.background.find((op) =>
			op.sprite.startsWith("house-"),
		);
		const step = layout.background.find((op) => op.sprite === "doorstep");
		const size = CELL * TILE;
		const cellX = (2 * 2 + MARGIN) * size;
		const cellY = MARGIN * size;
		expect(house).toMatchObject({ x: cellX, y: cellY - HOUSE_SHIFT * TILE });
		expect(step).toMatchObject({ x: cellX + TILE, y: cellY + TILE });
	});

	it("ne pose aucun décor sous le toit d'une maison remontée", () => {
		for (const id of ["a", "b", "c", "d", "e"]) {
			const layout = layoutStreet(id, "T> . M\n. . .\nM . M");
			const roofs = layout.background
				.filter((op) => op.sprite.startsWith("house-"))
				.map((op) => ({ x: op.x, y: op.y }));
			const decor = layout.background.filter((op) =>
				op.sprite.startsWith("decor-"),
			);
			for (const roof of roofs) {
				for (const d of decor) {
					// decor-0 à decor-3 sont des arbres de 2 tuiles sur 2
					const size = Number(d.sprite.slice(6)) < 4 ? 2 * TILE : TILE;
					const overlaps =
						d.x < roof.x + CELL * TILE &&
						d.x + size > roof.x &&
						d.y < roof.y + HOUSE_SHIFT * TILE &&
						d.y + size > roof.y;
					expect(overlaps).toBe(false);
				}
			}
		}
	});

	it("trace la grille sur l'herbe seulement, à mi-chemin entre les intersections", () => {
		const { background } = layoutStreet("s01", "T> . M\n. ~ .\n. . .");
		const roads = new Set(
			background
				.filter((op) => op.sprite.startsWith("floor:"))
				.map((op) => `${String(op.x)},${String(op.y)}`),
		);
		const grid = background.filter((op) => op.sprite.startsWith("grid-"));
		const step =
			cellCenter({ row: 0, col: 1 }).x - cellCenter({ row: 0, col: 0 }).x;
		expect(grid.length).toBeGreaterThan(0);
		for (const op of grid) {
			expect(roads.has(`${String(op.x)},${String(op.y)}`)).toBe(false);
			const middle = (op.sprite === "grid-v" ? op.x : op.y) + TILE / 2;
			expect(
				(middle + step / 2 - cellCenter({ row: 0, col: 0 }).x) % step,
			).toBe(0);
		}
	});

	it("ne plante des arbres qu'aux croisements de la grille, et pas à tous", () => {
		const step = 2 * CELL * TILE;
		let trees = 0;
		let crossings = 0;
		for (const id of ["a", "b", "c", "d", "e"]) {
			const layout = layoutStreet(id, "T> . M\n. . .\nM . M");
			crossings +=
				Math.ceil(layout.width / step) * Math.ceil(layout.height / step);
			for (const op of layout.background) {
				if (/^decor-[0-3]$/u.test(op.sprite)) {
					trees += 1;
					// Le centre de l'arbre, 2 tuiles sur 2, est sur les deux lignes
					expect((op.x + TILE) % step).toBe((CELL * TILE) / 2);
					expect((op.y + TILE) % step).toBe((CELL * TILE) / 2);
				}
			}
		}
		expect(trees).toBeGreaterThan(0);
		expect(trees).toBeLessThan(crossings);
	});

	it("tire les obstacles comme le domaine les voit", () => {
		const grid = "T> ~ ~\n~ . ~";
		const { obstacles } = placeObjects("s03", gridRows(grid));
		const choose = obstacleChooser("s03", grid);
		const drawn = layoutStreet("s03", grid).background.map((op) => op.sprite);
		expect(obstacles).toHaveLength(4);
		for (const { position, sprite } of obstacles) {
			expect(choose(position)).toBe(sprite);
			expect(drawn).toContain(sprite);
		}
		expect(choose({ row: 1, col: 1 })).toBe("pond");
	});
});

describe("outils de la grille", () => {
	it("lit les cases en ignorant les lignes vides", () => {
		expect(gridRows("\n T>  . \n\n M f \n")).toEqual([
			["T>", "."],
			["M", "f"],
		]);
	});

	it("place le centre d'une intersection en pixels", () => {
		expect(cellCenter({ row: 0, col: 0 })).toEqual({ x: 72, y: 72 });
		expect(cellCenter({ row: 1, col: 2 })).toEqual({ x: 264, y: 168 });
	});
});
