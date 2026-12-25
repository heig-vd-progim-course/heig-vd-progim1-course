// Ce qui change sur les cases : les feuilles à ramasser, et au-dessus des
// maisons, la commande qui attend ou le cœur d'une livraison.

import type { Cells, Position, Street } from "../../domaine/street.ts";
import { orderAt } from "../../domaine/street.ts";
import { CELL, HOUSE_SHIFT, TILE, cellCenter } from "./geometry.ts";
import type { SpriteSheet } from "./sprite-sheet.ts";

const INK = "#2b1f1f";
const PAPER = "#f4e4c1";

/** La commande d'une maison : le nombre de tasses, sur une petite étiquette. */
function drawOrder(
	ctx: CanvasRenderingContext2D,
	cups: number,
	{ x, y }: { readonly x: number; readonly y: number },
): void {
	ctx.fillStyle = INK;
	ctx.fillRect(x - 7, y - 7, 14, 14);
	ctx.fillStyle = PAPER;
	ctx.fillRect(x - 6, y - 6, 12, 12);
	ctx.fillStyle = INK;
	ctx.font = "bold 11px Atkinson Hyperlegible, sans-serif";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(String(cups), x, y);
}

export class CellMarks {
	private readonly sheet: SpriteSheet;

	constructor(sheet: SpriteSheet) {
		this.sheet = sheet;
	}

	/** Dessine les marques d'une rue. `bob` les fait flotter. */
	draw(
		ctx: CanvasRenderingContext2D,
		{ street, cells }: { readonly street: Street; readonly cells: Cells },
		bob: number,
	): void {
		cells.forEach((line, row) => {
			line.forEach((cell, col) => {
				const position = { row, col };
				if (cell === "leaves") {
					const { x, y } = cellCenter(position);
					this.sheet.draw(ctx, "leaf", { x: x - 8, y: y - 8 });
				} else if (cell === "house") {
					this.drawAboveRoof(ctx, "bang", { position, bob });
					this.drawOrderOf(ctx, orderAt(street, position), { position, bob });
				} else if (cell === "delivered") {
					this.drawAboveRoof(ctx, "heart", { position, bob });
				}
			});
		});
	}

	private drawAboveRoof(
		ctx: CanvasRenderingContext2D,
		sprite: string,
		house: { readonly position: Position; readonly bob: number },
	): void {
		const { x, y } = roofOf(house.position);
		this.sheet.draw(ctx, sprite, { x: x - 7, y: y - 11 + house.bob });
	}

	private drawOrderOf(
		ctx: CanvasRenderingContext2D,
		cups: number,
		house: { readonly position: Position; readonly bob: number },
	): void {
		if (cups > 0) {
			const { x, y } = roofOf(house.position);
			drawOrder(ctx, cups, { x: x + 11, y: y - 4 + house.bob });
		}
	}
}

/** Le haut du toit d'une maison, qui est remontée de HOUSE_SHIFT tuiles. */
function roofOf(position: Position): { x: number; y: number } {
	const { x, y } = cellCenter(position);
	return { x, y: y - (CELL * TILE) / 2 - HOUSE_SHIFT * TILE };
}
