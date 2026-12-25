// Théa sur le plateau : où elle est, où elle regarde, ce qu'elle ressent, et
// comment elle marche d'une position à l'autre.

import type { Mood } from "../../application/moods.ts";
import type { Direction, TheaState } from "../../domaine/street.ts";
import { animate } from "../navigateur/motion.ts";
import { cellCenter } from "./geometry.ts";
import type { SpriteSheet } from "./sprite-sheet.ts";

const STEP_MS = 340;
const SIZE = 16;
/** La colonne de chaque direction dans l'image de Théa. */
const COLUMN: Readonly<Record<Direction, number>> = {
	south: 0,
	north: 1,
	west: 2,
	east: 3,
};

/** Une position sur la grille, fractionnaire pendant un pas. */
interface Spot {
	readonly row: number;
	readonly col: number;
	readonly scale: number;
	readonly alpha: number;
}

/** Le moment d'un dessin : le numéro de l'image, et le balancement des bulles. */
export interface Beat {
	readonly tick: number;
	readonly bob: number;
}

function between(from: Spot, to: Spot, k: number): Spot {
	const mix = (a: number, b: number): number => a + (b - a) * k;
	return {
		row: mix(from.row, to.row),
		col: mix(from.col, to.col),
		scale: mix(from.scale, to.scale),
		alpha: mix(from.alpha, to.alpha),
	};
}

export class TheaSprite {
	private readonly sheet: SpriteSheet;
	private spot: Spot = { row: 0, col: 0, scale: 1, alpha: 1 };
	private direction: Direction = "east";
	private walking = false;
	private swimming = false;
	private mood: Mood | null = null;

	constructor(sheet: SpriteSheet) {
		this.sheet = sheet;
	}

	/** Pose Théa à son départ, sans émotion. */
	place({ position, direction }: TheaState): void {
		this.spot = { ...position, scale: 1, alpha: 1 };
		this.direction = direction;
		this.walking = false;
		this.swimming = false;
		this.mood = null;
	}

	/** Tourne Théa sur place, sans délai. */
	face(direction: Direction): void {
		this.direction = direction;
	}

	/** Théa est tombée dans une mare : on ne voit plus que sa tête. */
	swim(): void {
		this.swimming = true;
	}

	/** Une émotion au-dessus de la tête de Théa. */
	setMood(mood: Mood | null): void {
		this.mood = mood;
	}

	/**
	 * Déplace Théa, en marchant, vers une position (fractionnaire pour un
	 * sursaut). Elle s'efface quand elle rapetisse, sauf opacité donnée.
	 */
	async move(
		{ row, col }: Pick<Spot, "row" | "col">,
		direction: Direction,
		{ scale = 1, alpha = Math.min(1, scale * 1.3) } = {},
	): Promise<void> {
		const from = this.spot;
		const to = { row, col, scale, alpha };
		const moves = row !== from.row || col !== from.col;
		this.direction = direction;
		await animate(STEP_MS, (k) => {
			this.spot = between(from, to, k);
			this.walking = k < 1 && moves;
		});
	}

	draw(ctx: CanvasRenderingContext2D, { tick, bob }: Beat): void {
		if (this.swimming) {
			this.drawSwimming(ctx, tick);
		} else {
			this.drawStanding(ctx, tick);
		}
		if (this.mood !== null) {
			const { x, y } = cellCenter(this.spot);
			this.sheet.draw(ctx, `mood-${this.mood}`, { x: x - 7, y: y - 24 + bob });
		}
	}

	/** Dans une mare : seulement sa tête et les ondulations. */
	private drawSwimming(ctx: CanvasRenderingContext2D, tick: number): void {
		const { x, y } = cellCenter(this.spot);
		const wave = Math.floor(tick / 8) % 4;
		this.sheet.draw(ctx, "ripples", {
			x: x - 8,
			y: y - 4,
			crop: [wave * SIZE, 0, SIZE, SIZE],
		});
		this.sheet.draw(ctx, "thea", { x: x - 8, y: y - 7, crop: [0, 0, 16, 9] });
	}

	private drawStanding(ctx: CanvasRenderingContext2D, tick: number): void {
		const { x, y } = cellCenter(this.spot);
		const { scale, alpha } = this.spot;
		const step = this.walking ? Math.floor(tick / 6) % 4 : 0;
		ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
		this.sheet.draw(ctx, "thea", {
			x: x - 8 * scale,
			y: y - 8 * scale,
			crop: [COLUMN[this.direction] * SIZE, step * SIZE, SIZE, SIZE],
			size: [SIZE * scale, SIZE * scale],
		});
		ctx.globalAlpha = 1;
	}
}
