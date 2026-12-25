// Des gestes qui s'enchaînent : ce qu'une vue affiche doit suivre ce que la
// personne vient de faire, dans n'importe quel ordre.
import { expect, Game, test, type Level } from "./page-de-jeu.ts";

const TRAP: Level = {
	id: "piege",
	grids: ["T> M"],
	cards: ["avancer {#a}", "livrer {#b}", "piège : ramasser {#p}"],
};
const FIRST: Level = {
	id: "premiere",
	grids: ["T> . M"],
	cards: ["avancer {#a}", "avancer {#b}", "livrer {#c}"],
};
const TWO_HEIGHTS: Level = {
	id: "hauteurs",
	grids: ["T> . M", "T> . M\n.  . .\n.  . ."],
	cards: ["avancer {#a}", "avancer {#b}", "livrer {#c}"],
};

test("Exécuter suit le nombre de cartes de la tournée", async ({
	page,
	open,
}) => {
	await open([TRAP]);
	const game = new Game(page);
	for (const id of ["a", "b", "p"]) {
		await game.card(id).press("Delete");
	}
	await expect(game.root.locator(".tl-count")).toHaveText("0 carte");
	await expect(game.run).toBeDisabled();
	await expect(game.step).toBeDisabled();
	await game.card("a").press("Enter");
	await expect(game.run).toBeEnabled();
	await expect(game.step).toBeEnabled();
});

test("le plateau prend la hauteur de la rue affichée", async ({
	page,
	open,
}) => {
	await open([TWO_HEIGHTS]);
	const game = new Game(page);
	const height = () =>
		game.root
			.locator("canvas")
			.evaluate((canvas: HTMLCanvasElement) => canvas.height);
	const flat = await height();
	await game.root.locator(".tl-street").nth(1).click();
	expect(await height()).toBeGreaterThan(flat);
	await game.root.locator(".tl-street").first().click();
	expect(await height()).toBe(flat);
});

test("on ne change pas de rue au milieu d'une exécution en pause", async ({
	page,
	open,
}) => {
	await open([TWO_HEIGHTS]);
	const game = new Game(page);
	const tabs = game.root.locator(".tl-street");
	await game.arrange(["a", "b", "c"]);
	await game.step.click();
	await expect(game.step).toBeEnabled();
	await expect(tabs.nth(1)).toBeDisabled();
	await tabs.nth(1).click({ force: true });
	await expect(tabs.first()).toHaveAttribute("aria-current", "true");
	await game.root.getByRole("button", { name: "Mélanger/Recommencer" }).click();
	await tabs.nth(1).click();
	await expect(tabs.nth(1)).toHaveAttribute("aria-current", "true");
});

test("au clavier, le focus reste sur Pas à pas d'un pas à l'autre", async ({
	page,
	open,
}) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await open([FIRST]);
	const game = new Game(page);
	await game.arrange(["a", "b", "c"]);
	await game.step.focus();
	for (const id of ["a", "b"]) {
		await page.keyboard.press("Enter");
		await expect(game.step).toBeDisabled();
		await expect(game.card(id)).toHaveClass(/tl-current/);
		await expect(game.step).toBeEnabled();
		await expect(game.step).toBeFocused();
	}
});

test("un déplacement sans effet laisse la pause tranquille", async ({
	page,
	open,
}) => {
	await open([FIRST]);
	const game = new Game(page);
	await game.arrange(["a", "b", "c"]);
	await game.step.click();
	await expect(game.step).toBeEnabled();
	await game.card("c").press("ArrowDown");
	await game.card("a").press("ArrowUp");
	await expect(game.card("a")).toHaveClass(/tl-current/);
	await expect(game.card("a")).toBeFocused();
});

test("au retour d'une routine, son en-tête est mis en évidence", async ({
	page,
	open,
}) => {
	await open([
		{
			id: "retour",
			grids: ["T> M"],
			cards: [
				"appeler -> marche {#x}",
				"livrer {#c}",
				"routine marche",
				"avancer {#a}",
			],
		},
	]);
	const game = new Game(page);
	await game.arrange(["x", "c"]);
	for (const id of ["x", "a", "marche"]) {
		await game.step.click();
		await expect(game.card(id)).toHaveClass(/tl-current/);
		await expect(game.step).toBeEnabled();
	}
});

test("une carte prise avant l'exécution ne l'annule pas", async ({
	page,
	open,
}) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await open([FIRST]);
	const game = new Game(page);
	await game.arrange(["a", "b", "c"]);
	const target = await game.card("a").boundingBox();
	await game.card("c").locator(".tl-grip").hover();
	await page.mouse.down();
	await page.mouse.move((target?.x ?? 0) + 30, (target?.y ?? 0) + 4, {
		steps: 4,
	});
	await game.run.press("Enter");
	await page.mouse.up();
	await expect(game.bubble).toHaveText("Tournée terminée ! ★★★");
	expect(await game.order()).toEqual(["a", "b", "c"]);
});

test("la carte fautive et la rue sont décrites, pas seulement montrées", async ({
	page,
	open,
}) => {
	await open([FIRST]);
	const game = new Game(page);
	await expect(game.root.locator("canvas")).toHaveAttribute(
		"aria-label",
		"Rue 1 : 1 ligne, 3 colonnes. Théa : ligne 1, colonne 1, tournée vers la droite. Maison : ligne 1, colonne 3.",
	);
	await game.arrange(["c", "a", "b"]);
	await game.run.click();
	await expect(game.card("c")).toHaveAttribute(
		"aria-label",
		"Carte 1 : Livrer le thé, Théa s'est arrêtée ici",
	);
});
