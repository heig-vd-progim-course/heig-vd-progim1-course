// Le bac à sable : un éditeur, et le jeu qui suit ce qu'on écrit.
import { expect, Game, test } from "./page-de-jeu.ts";

const SANDBOX = '<div class="thealivery-sandbox"></div>';

test("le jeu suit le texte, et le brouillon est gardé", async ({
	page,
	open,
}) => {
	await open([], SANDBOX);
	const game = new Game(page);
	await expect(game.root.locator(".tl-street")).toHaveCount(2);

	const editor = page.getByRole("textbox", { name: "Niveau en Markdown" });
	await editor.fill("Allez-y.\n\n```text\nT> M\n```\n\n1. avancer\n2. livrer");
	await expect(game.root.locator(".tl-instruction")).toHaveText("Allez-y.");
	await expect(game.root.locator(".tl-card")).toHaveCount(2);

	await page.reload();
	await expect(game.root.locator(".tl-instruction")).toHaveText("Allez-y.");

	await editor.fill("1. voler");
	await expect(page.locator(".tl-invalid li").first()).toBeVisible();

	await page.getByRole("button", { name: "Revenir à l'exemple" }).click();
	await expect(game.root.locator(".tl-street")).toHaveCount(2);
});

test("réussir au bac à sable ne donne pas les étoiles d'un vrai niveau", async ({
	page,
	open,
}) => {
	await open([], SANDBOX);
	const game = new Game(page);
	const editor = page.getByRole("textbox", { name: "Niveau en Markdown" });
	await editor.fill(
		'<div class="thealivery" data-id="vrai-niveau" markdown>\n\nAllez-y.\n\n```text\nT> M\n```\n\n1. avancer {#a}\n2. livrer {#b}\n\n</div>',
	);
	await expect(game.root.locator(".tl-instruction")).toHaveText("Allez-y.");
	await game.arrange(["a", "b"]);
	await game.run.click();
	await expect(game.root.locator(".tl-stars")).toHaveText("★★★");
	expect(
		await page.evaluate(() =>
			localStorage.getItem("thealivery:stars:vrai-niveau"),
		),
	).toBeNull();
});
