// La navigation instantanée remplace le contenu sans recharger la page : un
// niveau quitté doit s'arrêter. Et une image absente doit se dire.
import type { Page } from "@playwright/test";
import { expect, Game, test, type Level } from "./page-de-jeu.ts";

const FIRST: Level = {
	id: "premiere",
	grids: ["T> . . . M"],
	cards: [
		"avancer {#a}",
		"avancer {#b}",
		"avancer {#c}",
		"avancer {#d}",
		"livrer {#e}",
	],
};

/** Le `document$` de Zensical, et les sons joués. */
const INSTANT = `<script>
	window.pages = [];
	window.document$ = { subscribe(f) { window.pages.push(f); f(); } };
	window.sounds = 0;
	HTMLMediaElement.prototype.play = () => { window.sounds += 1; return Promise.resolve(); };
</script>`;

/** Quitte la page : son contenu est remplacé, puis \`document$\` émet. */
const leave = (page: Page) =>
	page.evaluate(() => {
		document
			.querySelectorAll(".thealivery, .thealivery-sandbox")
			.forEach((node) => {
				node.remove();
			});
		(window as unknown as { pages: (() => void)[] }).pages.forEach((emit) => {
			emit();
		});
	});

const sounds = (page: Page) =>
	page.evaluate(() => (window as unknown as { sounds: number }).sounds);

test("une page quittée pendant l'exécution se tait et ne note rien", async ({
	page,
	open,
}) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await page.clock.install();
	await open([FIRST], INSTANT);
	const game = new Game(page);
	await game.arrange(["a", "b", "c", "d", "e"]);
	await game.root.locator(".tl-chip").click();
	await game.run.click();
	await expect(game.card("a")).toHaveClass(/tl-current/);
	await leave(page);
	const before = await sounds(page);
	await page.clock.runFor(5000);
	expect(await sounds(page)).toBe(before);
	expect(
		await page.evaluate(() =>
			localStorage.getItem("thealivery:stars:premiere"),
		),
	).toBeNull();
});

test("si les images manquent, la page le dit", async ({ page, open }) => {
	await page.route("**/atlas.json", (route) => route.fulfill({ status: 404 }));
	await open([FIRST]);
	await expect(page.locator(".tl-invalid")).toHaveText(
		"Le jeu n'a pas pu se charger. Rechargez la page.",
	);
});

test("sans stockage, la page garde quand même les étoiles et le son", async ({
	page,
	open,
}) => {
	await page.addInitScript(() => {
		Object.defineProperty(window, "localStorage", {
			get() {
				throw new Error("refusé");
			},
		});
	});
	await open([FIRST]);
	const game = new Game(page);
	const sound = game.root.locator(".tl-chip");
	await sound.click();
	await expect(sound).toHaveText("Son activé");
	await game.arrange(["a", "b", "c", "d", "e"]);
	await game.run.click();
	await expect(game.root.locator(".tl-stars")).toHaveText("★★★");
});
