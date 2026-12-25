// La page de test : des niveaux écrits comme Zensical les produit, servis sans
// serveur, et les gestes d'une personne qui joue.
import { existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import {
	test as base,
	expect,
	type Locator,
	type Page,
} from "@playwright/test";
import { BUILD } from "./construire.ts";

const DOCS = resolve("../../docs");

export interface Level {
	readonly id: string;
	readonly grids: readonly string[];
	readonly cards: readonly string[];
}

const escape = (text: string): string =>
	text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

function levelHtml({ id, grids, cards }: Level): string {
	const pre = grids.map((g) => `<pre><code>${escape(g)}</code></pre>`);
	const items = cards.map((c) => `<li>${escape(c)}</li>`);
	return `<div class="thealivery" data-id="${id}"><p>Une consigne.</p>${pre.join("")}<ol>${items.join("")}</ol></div>`;
}

/** Un niveau affiché, et ce que la personne peut y faire. */
export class Game {
	readonly root: Locator;
	readonly bubble: Locator;
	readonly run: Locator;
	readonly step: Locator;
	private readonly page: Page;

	constructor(page: Page, index = 0) {
		this.page = page;
		this.root = page.locator(".tl-game").nth(index);
		this.bubble = this.root.locator(".tl-say");
		this.run = this.root.getByRole("button", { name: "Exécuter" });
		this.step = this.root.getByRole("button", { name: "Pas à pas" });
	}

	card(id: string): Locator {
		return this.root.locator(`.tl-card[data-id="${id}"]`);
	}

	/** Les identifiants des cartes d'une zone, dans l'ordre affiché. */
	order(zone: "program" | "aside" = "program"): Promise<string[]> {
		return this.root
			.locator(`ol[data-zone="${zone}"] .tl-card`)
			.evaluateAll((cards) =>
				cards.map((card) => (card as HTMLElement).dataset.id ?? ""),
			);
	}

	/** Range la tournée au clavier, dans l'ordre donné. */
	async arrange(ids: readonly string[]): Promise<void> {
		for (const [to, id] of ids.entries()) {
			const from = (await this.order()).indexOf(id);
			for (let k = from; k > to; k -= 1) {
				await this.card(id).press("ArrowUp");
			}
		}
		expect((await this.order()).slice(0, ids.length)).toEqual(ids);
	}

	/** Glisse une carte par sa poignée jusqu'au milieu haut d'un élément. */
	async drag(id: string, target: Locator, dy = 4): Promise<void> {
		await this.card(id).locator(".tl-grip").hover();
		await this.page.mouse.down();
		const box = await target.boundingBox();
		if (box === null) {
			throw new Error("cible invisible");
		}
		await this.page.mouse.move(box.x + 30, box.y + dy, { steps: 5 });
		await this.page.mouse.up();
	}
}

export const test = base.extend<{
	open: (levels: readonly Level[], extra?: string) => Promise<void>;
}>({
	open: async ({ page }, use) => {
		let body = "";
		await page.route("http://jeu.test/**", async (route) => {
			const path = new URL(route.request().url()).pathname;
			const built = resolve(BUILD, basename(path));
			if (path === "/") {
				await route.fulfill({
					contentType: "text/html",
					body: `<!doctype html><html lang="fr"><meta charset="utf-8"><link rel="stylesheet" href="/stylesheets/thealivery.css"><body>${body}<script src="/javascripts/thealivery.js"></script></body></html>`,
				});
			} else if (path.startsWith("/javascripts/") && existsSync(built)) {
				await route.fulfill({ path: built });
			} else if (existsSync(DOCS + path)) {
				await route.fulfill({ path: DOCS + path });
			} else {
				await route.fulfill({ status: 404 });
			}
		});
		await use(async (levels, extra = "") => {
			body = levels.map(levelHtml).join("") + extra;
			await page.goto("/");
		});
	},
});

export { expect };
