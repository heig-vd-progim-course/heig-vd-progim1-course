// Les règles des sauts et des routines, vérifiées sur les cartes d'un niveau.
// Chaque fonction rend les erreurs qu'elle trouve, sans rien modifier.

import { isHeader, type CardSpec } from "./cards.ts";
import { sectionByCard } from "./program.ts";

export type JumpError =
	| { readonly code: "DUPLICATE_LABEL"; readonly label: string }
	| { readonly code: "UNKNOWN_LABEL"; readonly label: string }
	| { readonly code: "ROUTINE_FIRST" }
	| { readonly code: "EMPTY_ROUTINE"; readonly name: string }
	| { readonly code: "ROUTINE_TRAP"; readonly name: string }
	| { readonly code: "CALL_NOT_ROUTINE"; readonly label: string }
	| { readonly code: "JUMP_TO_ROUTINE"; readonly label: string }
	| { readonly code: "JUMP_OTHER_SECTION"; readonly label: string };

type Cards = readonly CardSpec[];

/** Une étiquette ne sert qu'une fois, et un saut vise une étiquette qui existe. */
function checkLabels(cards: Cards): JumpError[] {
	const ids = cards.map((card) => card.id);
	const known = new Set(ids);
	return [
		...ids
			.filter((id, i) => ids.indexOf(id) < i)
			.map((label) => ({ code: "DUPLICATE_LABEL", label }) as const),
		...cards.flatMap(({ target }) =>
			target === undefined || known.has(target)
				? []
				: [{ code: "UNKNOWN_LABEL", label: target } as const],
		),
	];
}

/** Le programme principal vient d'abord, et une routine a au moins une carte. */
function checkHeaders(cards: Cards): JumpError[] {
	const isHeaderAt = (i: number): boolean => {
		const card = cards[i];
		return card !== undefined && isHeader(card);
	};
	const errors: JumpError[] = isHeaderAt(0) ? [{ code: "ROUTINE_FIRST" }] : [];
	cards.forEach(({ id: name, trap }, i) => {
		if (!isHeaderAt(i)) {
			return;
		}
		if (trap) {
			errors.push({ code: "ROUTINE_TRAP", name });
		}
		if (i === cards.length - 1 || isHeaderAt(i + 1)) {
			errors.push({ code: "EMPTY_ROUTINE", name });
		}
	});
	return errors;
}

/** « appeler » vise une routine, et un saut reste dans sa section. */
function checkTargets(cards: Cards): JumpError[] {
	const sections = sectionByCard(cards);
	const mistake = (card: CardSpec, target: CardSpec) => {
		if (card.type === "call") {
			return isHeader(target) ? null : "CALL_NOT_ROUTINE";
		}
		if (isHeader(target)) {
			return "JUMP_TO_ROUTINE";
		}
		const same = sections.get(card.id) === sections.get(target.id);
		return same ? null : "JUMP_OTHER_SECTION";
	};
	return cards.flatMap((card) => {
		const target = cards.find(({ id }) => id === card.target);
		const code = target === undefined ? null : mistake(card, target);
		return target === undefined || code === null
			? []
			: [{ code, label: target.id }];
	});
}

export function checkJumps(cards: Cards): JumpError[] {
	return [
		...checkLabels(cards),
		...checkHeaders(cards),
		...checkTargets(cards),
	];
}
