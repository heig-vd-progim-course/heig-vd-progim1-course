// Une partie complète, dans un vrai navigateur : exécuter, réussir, échouer,
// recevoir de l'aide, avancer pas à pas.
import { expect, Game, test, type Level } from "./page-de-jeu.ts";

const FIRST: Level = {
	id: "premiere",
	grids: ["T> . M"],
	cards: ["avancer {#a}", "avancer {#b}", "livrer {#c}"],
};
const TWO_STREETS: Level = {
	id: "deux-rues",
	grids: ["T> . M", "T> . . M"],
	cards: [
		"avancer {#debut}",
		"si-maison -> fin",
		"aller -> debut",
		"livrer {#fin}",
	],
};

test("réussir du premier coup donne trois étoiles, gardées au retour", async ({
	page,
	open,
}) => {
	await open([FIRST]);
	const game = new Game(page);
	await expect(game.bubble).toHaveText(/Je suis prête/);
	await game.arrange(["a", "b", "c"]);
	await game.run.click();
	await expect(game.bubble).toHaveText("Tournée terminée ! ★★★");
	await expect(game.root.locator(".tl-attempts")).toHaveText("Essai : 1");
	await expect(game.root.locator(".tl-stars")).toHaveText("★★★");
	await page.reload();
	await expect(game.root.locator(".tl-stars")).toHaveAttribute(
		"aria-label",
		"3 étoiles sur 3",
	);
});

test("un échec désigne la carte fautive", async ({ page, open }) => {
	await open([FIRST]);
	const game = new Game(page);
	await game.arrange(["c", "a", "b"]);
	await game.run.click();
	await expect(game.bubble).toHaveText("Personne n'attend de thé ici.");
	await expect(game.root.locator(".tl-bubble")).toHaveAttribute(
		"data-tone",
		"fail",
	);
	await expect(game.card("c")).toHaveClass(/tl-failed/);
	await game.card("c").press("ArrowDown");
	await expect(game.root.locator(".tl-failed")).toHaveCount(0);
});

test("au troisième échec, l'aide verrouille la première carte", async ({
	page,
	open,
}) => {
	await open([FIRST]);
	const game = new Game(page);
	await game.arrange(["c", "a", "b"]);
	for (const essai of ["Essai : 1", "Essais : 2", "Essais : 3"]) {
		await game.run.click();
		await expect(game.root.locator(".tl-attempts")).toHaveText(essai);
	}
	await expect(game.root.locator(".tl-hint")).toHaveText(
		"Relisez la section juste au-dessus. J'ai placé la première carte pour vous.",
	);
	expect(await game.order()).toEqual(["a", "c", "b"]);
	await expect(game.card("a")).toHaveClass(/tl-locked/);
	await expect(game.card("a")).toHaveAttribute(
		"aria-label",
		"Carte 1 : Avancer, verrouillée par l'aide",
	);
	await game.card("c").press("ArrowUp");
	expect(await game.order()).toEqual(["a", "c", "b"]);
});

test("pas à pas, puis déplacer une carte annule l'exécution", async ({
	page,
	open,
}) => {
	await open([FIRST]);
	const game = new Game(page);
	await game.arrange(["a", "b", "c"]);
	await game.step.click();
	await expect(game.card("a")).toHaveClass(/tl-current/);
	await expect(game.step).toBeEnabled();
	await game.step.click();
	await expect(game.card("b")).toHaveClass(/tl-current/);
	await expect(game.step).toBeEnabled();
	await game.card("c").press("ArrowUp");
	await expect(game.root.locator(".tl-current")).toHaveCount(0);
	await expect(game.root.locator(".tl-attempts")).toHaveText("");
	await game.card("c").press("ArrowDown");
	await game.run.click();
	await expect(game.bubble).toHaveText("Tournée terminée ! ★★★");
});

test("deux rues : la même tournée les livre toutes les deux", async ({
	page,
	open,
}) => {
	await open([TWO_STREETS]);
	const game = new Game(page);
	const streets = game.root.locator(".tl-street");
	await expect(streets).toHaveText(["Rue 1", "Rue 2"]);
	await streets.nth(1).click();
	await expect(streets.nth(1)).toHaveAttribute("aria-current", "true");
	await expect(game.root.locator("canvas")).toHaveAttribute(
		"aria-label",
		"Rue 2 : 1 ligne, 4 colonnes. Théa : ligne 1, colonne 1, tournée vers la droite. Maison : ligne 1, colonne 4.",
	);
	await game.arrange(["debut", "@1", "@2", "fin"]);
	await expect(game.card("@1")).toHaveAttribute(
		"aria-label",
		"Carte 2 : Si une maison attend ici, aller à 4",
	);
	await expect(game.root.locator(".tl-arrows path")).toHaveCount(4);
	await game.run.click();
	await expect(game.bubble).toHaveText("Tournée terminée ! ★★★");
	await expect(streets).toHaveText(["Rue 1 ✓", "Rue 2 ✓"]);
});

test("un niveau à tasses montre la commande et la charrette", async ({
	page,
	open,
}) => {
	await open([
		{
			id: "tasses",
			grids: ["T> M2"],
			cards: ["remplir 3 {#r}", "avancer {#a}", "livrer {#l}"],
		},
	]);
	const game = new Game(page);
	const slate = game.root.locator(".tl-slate");
	await expect(slate).toHaveText("Charrette : 0 tasse");
	await game.arrange(["r", "a", "l"]);
	await game.step.click();
	await expect(slate).toHaveText("Charrette : 3 tasses");
	await expect(game.bubble).toHaveText("Ma charrette contient 3 tasses.");
	await game.run.click();
	await expect(slate).toHaveText("Charrette : 1 tasse");
	await expect(game.bubble).toHaveText("Tournée terminée ! ★★★");
});

test("mélanger remet Théa au départ et sa phrase du début", async ({
	page,
	open,
}) => {
	await open([FIRST]);
	const game = new Game(page);
	await game.arrange(["c", "a", "b"]);
	await game.run.click();
	await expect(game.bubble).toHaveText("Personne n'attend de thé ici.");
	await game.root.getByRole("button", { name: "Mélanger/Recommencer" }).click();
	await expect(game.bubble).toHaveText(/Je suis prête/);
	await expect(game.root.locator(".tl-failed")).toHaveCount(0);
	expect(await game.order()).not.toEqual(["a", "b", "c"]);
});

test("le son se règle une fois pour tous les niveaux de la page", async ({
	page,
	open,
}) => {
	await open([FIRST, { ...FIRST, id: "seconde" }]);
	const buttons = page.locator(".tl-chip");
	await expect(buttons).toHaveText(["Son coupé", "Son coupé"]);
	await buttons.first().click();
	await expect(buttons).toHaveText(["Son activé", "Son activé"]);
	await page.reload();
	await expect(buttons.nth(1)).toHaveAttribute("aria-pressed", "true");
});

test("un niveau invalide est remplacé par ses erreurs", async ({
	page,
	open,
}) => {
	await open([
		{ id: "faux", grids: ["T> . X"], cards: ["avancer", "voler"] },
		FIRST,
	]);
	await expect(page.locator(".tl-invalid li")).toHaveText([
		"Niveau invalide : symbole inconnu X, ligne 1.",
		"Niveau invalide : carte inconnue voler.",
	]);
	await expect(page.locator(".tl-game")).toHaveCount(1);
});

test("la carte fautive se voit, elle n'a pas seulement une classe", async ({
	page,
	open,
}) => {
	await open([FIRST]);
	const game = new Game(page);
	await game.arrange(["c", "a", "b"]);
	await game.run.focus();
	const before = await game.card("c").screenshot();
	await game.run.click();
	await expect(game.card("c")).toHaveClass(/tl-failed/);
	const after = await game.card("c").screenshot();
	expect(after.equals(before)).toBe(false);
});
