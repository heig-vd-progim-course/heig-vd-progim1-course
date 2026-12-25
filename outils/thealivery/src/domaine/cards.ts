// Les cartes : leurs types, le mot de chacune dans un niveau (« avancer »,
// « si-maison »), et ce que chacune attend.

export type CardType =
	| "move"
	| "turn-left"
	| "turn-right"
	| "pick-up"
	| "deliver"
	| "go-to"
	| "if-house"
	| "call"
	| "routine"
	| "fill"
	| "add";

export interface CardSpec {
	/**
	 * L'étiquette `{#nom}` si la carte en a une, sinon `@` et sa position. Pour
	 * l'en-tête d'une routine, le nom de la routine.
	 */
	readonly id: string;
	readonly type: CardType;
	/** Une carte piège : le programme doit réussir sans elle. */
	readonly trap: boolean;
	/** Pour un saut : l'identifiant de la carte visée. */
	readonly target?: string;
	/** Pour « remplir » et « ajouter » : le nombre de tasses. */
	readonly amount?: number;
}

type InstructionType = Exclude<CardType, "routine">;

/** Le mot de chaque carte dans un niveau. Une carte sans mot ne compile pas. */
const WORD_OF: Readonly<Record<InstructionType, string>> = {
	move: "avancer",
	"turn-left": "tourner-gauche",
	"turn-right": "tourner-droite",
	"pick-up": "ramasser",
	deliver: "livrer",
	"go-to": "aller",
	"if-house": "si-maison",
	call: "appeler",
	fill: "remplir",
	add: "ajouter",
};

/** La carte que désigne chaque mot. */
export const WORDS: ReadonlyMap<string, CardType> = new Map(
	Object.entries(WORD_OF).map(([type, word]) => [
		word,
		type as InstructionType,
	]),
);

const JUMPS: ReadonlySet<CardType> = new Set(["go-to", "if-house", "call"]);
const AMOUNTS: ReadonlySet<CardType> = new Set(["fill", "add"]);

/** Une carte qui désigne une autre carte : un saut, ou l'appel d'une routine. */
export function isJump(type: CardType): boolean {
	return JUMPS.has(type);
}

/** Une carte qui porte un nombre de tasses. */
export function takesAmount(type: CardType): boolean {
	return AMOUNTS.has(type);
}

/** L'en-tête d'une routine : fixe, il ne s'exécute pas. */
export function isHeader(card: CardSpec): boolean {
	return card.type === "routine";
}
