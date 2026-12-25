// La fabrique des cartes : elle lit une carte écrite dans un niveau
// (« avancer », « si-maison -> fin », « piège : tourner-gauche »,
// « remplir 3 », « routine demi-tour »).

import {
	isJump,
	takesAmount,
	WORDS,
	type CardSpec,
	type CardType,
} from "./cards.ts";

type CardErrorCode =
	| "UNKNOWN_CARD"
	| "MISSING_TARGET"
	| "UNEXPECTED_TARGET"
	| "MISSING_AMOUNT"
	| "UNEXPECTED_AMOUNT"
	| "MISSING_NAME";

export type CardError = {
	readonly [Code in CardErrorCode]: {
		readonly code: Code;
		readonly word: string;
	};
}[CardErrorCode];

type ParseCardResult =
	| { readonly ok: true; readonly card: CardSpec }
	| { readonly ok: false; readonly error: CardError };

const TRAP = /^piège\s*:/u;
const LABEL = /\{#([^\s{}]+)\}$/u;
const AMOUNT = /^(\S+)\s+(\d+)$/u;
const ROUTINE = /^routine(?:\s+(\S+))?$/u;
const ARROW = "->";

/** Une carte découpée en morceaux, pas encore vérifiée. */
interface Written {
	readonly trap: boolean;
	readonly label: string | undefined;
	readonly target: string | undefined;
	/** Ce qui reste : le mot, et son nombre s'il en a un. */
	readonly rest: string;
}

/** Sépare « aller -> fin » en « aller » et « fin ». */
function splitTarget(text: string): Pick<Written, "rest" | "target"> {
	const at = text.indexOf(ARROW);
	const target = text.slice(at + ARROW.length).trim();
	if (at < 0 || target === "" || /\s/u.test(target)) {
		return { rest: text, target: undefined };
	}
	return { rest: text.slice(0, at).trim(), target };
}

function split(text: string): Written {
	const trimmed = text.trim();
	const body = trimmed.replace(TRAP, "").trim();
	const label = LABEL.exec(body)?.[1];
	return {
		trap: TRAP.test(trimmed),
		label,
		...splitTarget(body.replace(LABEL, "").trim()),
	};
}

function mistake(code: CardErrorCode, word: string): ParseCardResult {
	return { ok: false, error: { code, word } };
}

function parseHeader(
	{ trap, target }: Written,
	name: string | undefined,
): ParseCardResult {
	if (name === undefined) {
		return mistake("MISSING_NAME", "routine");
	}
	if (target !== undefined) {
		return mistake("UNEXPECTED_TARGET", "routine");
	}
	return { ok: true, card: { id: name, type: "routine", trap } };
}

/** Ce qui manque à une carte, ou ce qu'elle a de trop. */
function findMistake(
	type: CardType,
	target: string | undefined,
	amount: number | undefined,
): CardErrorCode | null {
	if (isJump(type) !== (target !== undefined)) {
		return isJump(type) ? "MISSING_TARGET" : "UNEXPECTED_TARGET";
	}
	if (takesAmount(type) !== (amount !== undefined)) {
		return takesAmount(type) ? "MISSING_AMOUNT" : "UNEXPECTED_AMOUNT";
	}
	return null;
}

/** Sépare « remplir 3 » en « remplir » et 3. */
function splitAmount(rest: string): {
	readonly word: string;
	readonly amount: number | undefined;
} {
	const [, word = rest, digits] = AMOUNT.exec(rest) ?? [];
	return { word, amount: digits === undefined ? undefined : Number(digits) };
}

function parseInstruction(written: Written, index: number): ParseCardResult {
	const { trap, label, target, rest } = written;
	const { word, amount } = splitAmount(rest);
	const type = WORDS.get(word);
	if (type === undefined) {
		return mistake("UNKNOWN_CARD", rest);
	}
	const code = findMistake(type, target, amount);
	if (code !== null) {
		return mistake(code, word);
	}
	const card: CardSpec = {
		id: label ?? `@${String(index)}`,
		type,
		trap,
		...(target === undefined ? {} : { target }),
		...(amount === undefined ? {} : { amount }),
	};
	return { ok: true, card };
}

/**
 * Lit une carte. L'ordre des éléments est fixe : `piège :`, le mot, un nombre
 * pour « remplir » et « ajouter », `-> nom` pour un saut ou un appel, puis
 * `{#nom}` pour une carte visée par un saut. L'en-tête d'une routine s'écrit
 * `routine nom`.
 */
export function parseCard(text: string, index: number): ParseCardResult {
	const written = split(text);
	const routine = ROUTINE.exec(written.rest);
	return routine === null
		? parseInstruction(written, index)
		: parseHeader(written, routine[1]);
}
