// Le HTML d'une carte : sa poignée, son numéro, son icône et sa phrase.

import { isHeader, type CardSpec } from "../../domaine/cards.ts";
import { vendorUrl } from "../navigateur/assets.ts";
import { el, svg } from "../navigateur/dom.ts";
import { LOOKS } from "./card-looks.ts";

/** La carte fautive, pour une personne qui ne voit pas sa couleur. */
const STOPPED = ", Théa s'est arrêtée ici";

/** Tout ce qu'une carte montre, une fois la tournée connue. */
export interface CardFace {
	readonly card: CardSpec;
	/** Le numéro affiché, ou null pour une carte mise de côté. */
	readonly number: number | null;
	/** La cible d'un saut, et sa couleur. */
	readonly target: string | null;
	readonly color: string | null;
	readonly locked: boolean;
	/** La carte en cours d'exécution, mise en évidence par le cadre wood3. */
	readonly current: boolean;
	readonly failed: boolean;
}

/** Les six points de la poignée. */
function dots(): SVGSVGElement {
	const image = svg("svg", { viewBox: "0 0 10 16", "aria-hidden": "true" });
	const group = svg("g", { fill: "currentColor" });
	for (const cy of [3, 8, 13]) {
		group.append(
			svg("circle", { cx: 3, cy, r: 1.4 }),
			svg("circle", { cx: 7, cy, r: 1.4 }),
		);
	}
	image.append(group);
	return image;
}

function gripNode(locked: boolean): HTMLElement {
	if (!locked) {
		return el("span", { class: "tl-grip", title: "Glisser pour déplacer" }, [
			dots(),
		]);
	}
	const lock = el("img", {
		class: "tl-lock",
		src: vendorUrl("ui/lock.png"),
		alt: "",
		width: 24,
		height: 24,
		title: "Placée et verrouillée par l'aide",
	});
	return el("span", { class: "tl-grip" }, [lock]);
}

function iconNode(card: CardSpec): HTMLElement {
	const { name, width, height } = LOOKS[card.type].icon;
	const src = vendorUrl(`ui/icon-${name}.png`);
	return el("span", { class: "tl-ico", "aria-hidden": "true" }, [
		el("img", { src, alt: "", width, height }),
	]);
}

/** La phrase, sa cible en couleur à la fin. */
function labelNode(text: string, { target, color }: CardFace): HTMLElement {
	if (target === null) {
		return el("span", { class: "tl-txt" }, [text]);
	}
	const strong = el("b", {}, [target]);
	strong.style.color = color ?? "";
	const before = text.slice(0, text.length - target.length);
	return el("span", { class: "tl-txt" }, [before, strong]);
}

/** L'en-tête d'une routine : ni numéro, ni poignée. */
function headerNode(face: CardFace): HTMLLIElement {
	const { card } = face;
	const classes = classesOf({ ...face, locked: false });
	return el("li", { class: `${classes} tl-header`, "data-id": card.id }, [
		el("span", { class: "tl-grip" }),
		el("span", { class: "tl-n" }),
		iconNode(card),
		el("span", { class: "tl-txt" }, ["Routine ", el("b", {}, [card.id])]),
		...(face.failed ? [el("span", { class: "tl-spoken" }, [STOPPED])] : []),
	]);
}

function classesOf({ locked, current, failed }: CardFace): string {
	return [
		"tl-card",
		...(locked ? ["tl-locked"] : []),
		...(current ? ["tl-current"] : []),
		...(failed ? ["tl-failed"] : []),
	].join(" ");
}

export function cardNode(face: CardFace): HTMLLIElement {
	const { card, number, target, locked, failed } = face;
	if (isHeader(card)) {
		return headerNode(face);
	}
	const text = LOOKS[card.type].text(target ?? "", card);
	const prefix = number === null ? "" : `Carte ${String(number)} : `;
	const suffix =
		(locked ? ", verrouillée par l'aide" : "") + (failed ? STOPPED : "");
	return el(
		"li",
		{
			class: classesOf(face),
			tabindex: 0,
			"data-id": card.id,
			"aria-label": prefix + text + suffix,
		},
		[
			gripNode(locked),
			el("span", { class: "tl-n", "aria-hidden": "true" }, [
				number === null ? "–" : String(number),
			]),
			iconNode(card),
			labelNode(text, face),
		],
	);
}
