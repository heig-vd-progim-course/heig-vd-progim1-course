// La planche d'images du jeu : elle dessine un morceau de l'atlas, par son nom.

import type { Atlas } from "../navigateur/assets.ts";

/** Où dessiner une image, en pixels du pack. */
interface Placement {
	readonly x: number;
	readonly y: number;
	/** Un morceau de l'image (x, y, largeur, hauteur), ou toute l'image. */
	readonly crop?: readonly [number, number, number, number];
	/** La taille dessinée, si elle diffère de celle de l'image. */
	readonly size?: readonly [number, number];
}

export class SpriteSheet {
	private readonly atlas: Atlas;

	constructor(atlas: Atlas) {
		this.atlas = atlas;
	}

	draw(
		ctx: CanvasRenderingContext2D,
		name: string,
		{ x, y, crop, size }: Placement,
	): void {
		const box = this.atlas.sprites.get(name);
		if (box === undefined) {
			return;
		}
		const [left, top, width, height] = box;
		const [cx, cy, cw, ch] = crop ?? [0, 0, width, height];
		const [dw, dh] = size ?? [cw, ch];
		ctx.drawImage(this.atlas.image, left + cx, top + cy, cw, ch, x, y, dw, dh);
	}
}
