// Déplacer les cartes, à la souris et au clavier.
import { expect, Game, test, type Level } from "./page-de-jeu.ts";

const TRAP: Level = {
	id: "piege",
	grids: ["T> . M"],
	cards: [
		"avancer {#a}",
		"avancer {#b}",
		"livrer {#c}",
		"piège : ramasser {#p}",
	],
};
const ROUTINE: Level = {
	id: "routine",
	grids: ["T> . M"],
	cards: [
		"appeler -> marche {#x}",
		"livrer {#c}",
		"routine marche",
		"avancer {#a}",
		"avancer {#b}",
	],
};

test("glisser une carte au-dessus d'une autre", async ({ page, open }) => {
	await open([TRAP]);
	const game = new Game(page);
	await game.arrange(["a", "b", "c", "p"]);
	await game.drag("c", game.card("a"));
	expect(await game.order()).toEqual(["c", "a", "b", "p"]);
	await expect(page.locator(".tl-ghost, .tl-mark, .tl-dragging")).toHaveCount(
		0,
	);
});

test("un petit mouvement ne déplace rien", async ({ page, open }) => {
	await open([TRAP]);
	const game = new Game(page);
	const before = await game.order();
	await game.card("a").locator(".tl-grip").hover();
	await page.mouse.down();
	const box = await game.card("a").locator(".tl-grip").boundingBox();
	await page.mouse.move((box?.x ?? 0) + 8, (box?.y ?? 0) + 8);
	await page.mouse.up();
	expect(await game.order()).toEqual(before);
});

test("mettre une carte de côté, à la souris puis au clavier", async ({
	page,
	open,
}) => {
	await open([TRAP]);
	const game = new Game(page);
	const aside = game.root.locator('ol[data-zone="aside"]');
	await game.drag("p", aside, 20);
	expect(await game.order("aside")).toEqual(["p"]);
	await expect(game.root.locator(".tl-count")).toHaveText("3 cartes");
	await game.card("p").press("Enter");
	expect((await game.order()).at(-1)).toBe("p");
	await game.card("p").press("Delete");
	await expect(game.card("p")).toBeFocused();
	expect(await game.order("aside")).toEqual(["p"]);
	await game.arrange(["a", "b", "c"]);
	await game.run.click();
	await expect(game.bubble).toHaveText("Tournée terminée ! ★★★");
});

test("une carte ne sort pas de sa routine", async ({ page, open }) => {
	await open([ROUTINE]);
	const game = new Game(page);
	const [main, routine] = [
		game.root.locator('ol[data-home="0"]'),
		game.root.locator('ol[data-home="1"]'),
	];
	await expect(routine).toHaveAttribute("aria-label", "Routine marche");
	await expect(routine.locator(".tl-header")).toHaveText(/Routine marche/);
	const inRoutine = await routine.locator(".tl-card").count();
	await game.drag("a", main);
	await expect(routine.locator(".tl-card")).toHaveCount(inRoutine);
	await game.drag("b", game.card("a"));
	const order = await game.order();
	expect(order.indexOf("b")).toBe(order.indexOf("a") - 1);
	await game.drag("a", game.card("b"));
	expect((await game.order()).slice(-2)).toEqual(["a", "b"]);
});

test("les cartes ne bougent pas pendant l'exécution", async ({
	page,
	open,
}) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await open([TRAP]);
	const game = new Game(page);
	await game.arrange(["a", "b", "c", "p"]);
	await game.run.click();
	await expect(game.run).toBeDisabled();
	await game.card("c").press("ArrowUp");
	expect(await game.order()).toEqual(["a", "b", "c", "p"]);
});

test("une carte déplacée au clavier reste à l'écran", async ({
	page,
	open,
}) => {
	await page.setViewportSize({ width: 900, height: 420 });
	await open([
		{
			id: "longue",
			grids: ["T> . . . . . . M"],
			cards: [
				...Array.from({ length: 7 }, (_, k) => `avancer {#c${String(k)}}`),
				"livrer {#fin}",
			],
		},
	]);
	const game = new Game(page);
	const [first = ""] = await game.order();
	await game.card(first).focus();
	for (let k = 0; k < 7; k += 1) {
		await page.keyboard.press("ArrowDown");
		await expect(game.card(first)).toBeInViewport({ ratio: 0.99 });
	}
	expect((await game.order()).at(-1)).toBe(first);
});

test("une carte montée au clavier ne passe pas sous l'en-tête du site", async ({
	page,
	open,
}) => {
	await page.setViewportSize({ width: 900, height: 420 });
	await open(
		[
			{
				id: "longue",
				grids: ["T> . . . . . . M"],
				cards: [
					...Array.from({ length: 7 }, (_, k) => `avancer {#c${String(k)}}`),
					"livrer {#fin}",
				],
			},
		],
		'<div id="entete" style="position:fixed;top:0;left:0;right:0;height:48px;background:#fff">En-tête</div>',
	);
	const game = new Game(page);
	const last = (await game.order()).at(-1) ?? "";
	await game.card(last).focus();
	for (let k = 0; k < 7; k += 1) {
		await page.keyboard.press("ArrowUp");
		const box = await game.card(last).boundingBox();
		expect(box?.y).toBeGreaterThanOrEqual(48);
	}
	expect((await game.order())[0]).toBe(last);
});

test("le clic droit ne prend pas une carte", async ({ page, open }) => {
	await open([TRAP]);
	const game = new Game(page);
	await game.arrange(["a", "b", "c", "p"]);
	const top = await game.card("a").boundingBox();
	await game.card("c").locator(".tl-grip").hover();
	await page.mouse.down({ button: "right" });
	await page.mouse.move((top?.x ?? 0) + 30, (top?.y ?? 0) + 4, { steps: 4 });
	await page.mouse.up({ button: "right" });
	expect(await game.order()).toEqual(["a", "b", "c", "p"]);
});

test("un second doigt ne prend pas une seconde carte", async ({
	page,
	open,
}) => {
	await open([TRAP]);
	const game = new Game(page);
	await game.arrange(["a", "b", "c", "p"]);
	await game.card("c").locator(".tl-grip").hover();
	await page.mouse.down();
	await page.mouse.move(300, 500, { steps: 4 });
	await game.card("a").locator(".tl-grip").dispatchEvent("pointerdown", {
		pointerId: 1,
		button: 0,
		clientX: 20,
		clientY: 20,
	});
	await page.mouse.move(310, 520, { steps: 4 });
	await expect(page.locator(".tl-ghost")).toHaveCount(1);
	await expect(page.locator(".tl-dragging")).toHaveAttribute("data-id", "c");
	await page.mouse.up();
	await expect(page.locator(".tl-ghost")).toHaveCount(0);
});
