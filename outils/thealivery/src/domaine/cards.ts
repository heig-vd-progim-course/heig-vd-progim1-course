// Les cartes : leurs types, et ce que chacune attend. C'est le seul endroit
// qui connaît le vocabulaire des niveaux (« avancer », « si-maison »).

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

/** Le mot du Markdown pour chaque type de carte. */
export const WORDS: ReadonlyMap<string, CardType> = new Map([
	["avancer", "move"],
	["tourner-gauche", "turn-left"],
	["tourner-droite", "turn-right"],
	["ramasser", "pick-up"],
	["livrer", "deliver"],
	["aller", "go-to"],
	["si-maison", "if-house"],
	["appeler", "call"],
	["remplir", "fill"],
	["ajouter", "add"],
]);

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
