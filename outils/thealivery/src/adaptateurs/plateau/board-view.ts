// Le plateau : le décor de la rue, dessiné une fois, puis à chaque image Théa,
// les feuilles et les marques des maisons. Le dessin se fait à la taille du
// pack, agrandi d'un facteur entier : le pixel art reste net.

import type { Cells, Street } from "../../domaine/street.ts";
import { el } from "../navigateur/dom.ts";
import { CellMarks } from "./cell-marks.ts";
import type { SpriteSheet } from "./sprite-sheet.ts";
import type { StreetLayout } from "./street-layout.ts";
import { TheaSprite } from "./thea-sprite.ts";

/** Agrandissement du dessin interne ; l'affichage est réglé par le CSS. */
const SCALE = 3;
/** Le temps laissé à la page pour accueillir le plateau, en images. */
const GRACE_FRAMES = 60;

/** Une rue et son décor, peint une fois dans un canevas hors écran. */
interface Scene {
	readonly street: Street;
	readonly background: HTMLCanvasElement;
}

function paint(
	sheet: SpriteSheet,
	{ width, height, background }: StreetLayout,
): HTMLCanvasElement {
	const canvas = el("canvas", { width, height });
	const ctx = canvas.getContext("2d");
	if (ctx !== null) {
		background.forEach(({ sprite, x, y }) => {
			sheet.draw(ctx, sprite, { x, y });
		});
	}
	return canvas;
}

function describe({ rows, cols, start }: Street, index: number): string {
	const { row, col } = start.position;
	return (
		`Rue ${String(index + 1)} : grille de ${String(rows)} sur ${String(cols)}, ` +
		`Théa ligne ${String(row + 1)}, colonne ${String(col + 1)}.`
	);
}

export class BoardView {
	readonly canvas = el("canvas", { class: "tl-map", role: "img" });
	readonly thea: TheaSprite;
	private readonly marks: CellMarks;
	private readonly scenes: readonly Scene[];
	private readonly observer: IntersectionObserver;
	private index = 0;
	private cells: Cells = [];
	private tick = 0;
	private frame = 0;
	private visible = true;

	constructor(
		sheet: SpriteSheet,
		streets: readonly Street[],
		layoutOf: (index: number) => StreetLayout,
	) {
		this.thea = new TheaSprite(sheet);
		this.marks = new CellMarks(sheet);
		this.scenes = streets.map((street, k) => ({
			street,
			background: paint(sheet, layoutOf(k)),
		}));
		this.observer = new IntersectionObserver((entries) => {
			this.visible = entries.some((entry) => entry.isIntersecting);
		});
		this.observer.observe(this.canvas);
		this.show(0);
		this.nextFrame();
	}

	destroy(): void {
		cancelAnimationFrame(this.frame);
		this.observer.disconnect();
	}

	/** Affiche une rue, Théa à son départ. */
	show(index: number): void {
		const scene = this.scenes[index];
		if (scene === undefined) {
			return;
		}
		const { street } = scene;
		this.index = index;
		this.cells = street.cells;
		this.thea.place(street.start);
		this.canvas.setAttribute("aria-label", describe(street, index));
		this.draw();
	}

	setCells(cells: Cells): void {
		this.cells = cells;
	}

	private nextFrame(): void {
		this.frame = requestAnimationFrame(() => {
			this.animate();
		});
	}

	private animate(): void {
		// Page quittée (navigation instantanée) : le plateau s'arrête
		if (!this.canvas.isConnected && this.tick > GRACE_FRAMES) {
			this.destroy();
			return;
		}
		this.tick += 1;
		if (this.visible) {
			this.draw();
		}
		this.nextFrame();
	}

	private draw(): void {
		const scene = this.scenes[this.index];
		const ctx = this.canvas.getContext("2d");
		if (scene === undefined || ctx === null) {
			return;
		}
		this.drawBackground(ctx, scene.background);
		const { tick, cells } = this;
		const bob = Math.round(Math.sin(tick / 9) * 1.5);
		this.marks.draw(ctx, { street: scene.street, cells }, bob);
		this.thea.draw(ctx, { tick, bob });
	}

	private drawBackground(
		ctx: CanvasRenderingContext2D,
		background: HTMLCanvasElement,
	): void {
		this.fit(background);
		ctx.imageSmoothingEnabled = false;
		ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
		ctx.drawImage(background, 0, 0);
	}

	/** Donne au plateau la taille de la rue. */
	private fit({ width, height }: HTMLCanvasElement): void {
		if (this.canvas.width === width * SCALE) {
			return;
		}
		this.canvas.width = width * SCALE;
		this.canvas.height = height * SCALE;
		this.canvas.style.aspectRatio = `${String(width)} / ${String(height)}`;
		this.canvas.style.setProperty("--tl-map-width", `${String(width * 2)}px`);
	}
}
