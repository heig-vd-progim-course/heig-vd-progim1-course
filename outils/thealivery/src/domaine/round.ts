// La tournée de Théa, telle que la personne la compose : l'ordre des cartes,
// celles mises de côté, celles placées par l'aide. C'est l'agrégat du jeu :
// toute modification passe par lui, et il garde ses règles.
//
// - Une carte reste dans sa section : le programme principal, ou sa routine.
// - Une carte placée par l'aide, ou un en-tête, ne bouge pas.
// - Rien ne se glisse au-dessus des cartes placées par l'aide.
//
// Une tournée est immuable : la modifier en rend une nouvelle.

import { isHeader, type CardSpec } from "./cards.ts";
import { solutionOf, type LevelSpec } from "./level.ts";
import { sectionByCard, sectionsOf, type Program } from "./program.ts";
import { shuffleApart, type Draw } from "./shuffle.ts";

/** Où se trouve une carte : dans la tournée, ou mise de côté. */
export type Place = "program" | "aside";

type Cards = readonly CardSpec[];

/** Ce qui ne change jamais dans une tournée : ses sections et sa solution. */
class ProgramShape {
	private readonly solution: Cards;
	private readonly sections: ReadonlyMap<string, number>;
	/** L'en-tête de chaque section, null pour le programme principal. */
	private readonly headers: readonly (CardSpec | null)[];

	constructor(level: LevelSpec) {
		this.solution = solutionOf(level);
		this.sections = sectionByCard(level.cards);
		this.headers = sectionsOf(level.cards).map(({ header }) => header);
	}

	sectionOf(id: string): number {
		return this.sections.get(id) ?? 0;
	}

	/** Les cartes d'une section, en-têtes exclus, dans l'ordre de la liste. */
	inSection(cards: Cards, section: number): CardSpec[] {
		return cards.filter(
			(card) => !isHeader(card) && this.sectionOf(card.id) === section,
		);
	}

	solutionIn(section: number): CardSpec[] {
		return this.inSection(this.solution, section);
	}

	/** Les k premières cartes de la solution, en-têtes exclus. */
	firstCards(k: number): CardSpec[] {
		return this.solution.filter((card) => !isHeader(card)).slice(0, k);
	}

	/** Une tournée complète, à partir des cartes de chaque section. */
	assemble(bodyOf: (section: number) => Cards): CardSpec[] {
		return this.headers.flatMap((header, section) => [
			...(header === null ? [] : [header]),
			...bodyOf(section),
		]);
	}
}

const clamp = (n: number, [first, last]: readonly [number, number]): number =>
	Math.max(first, Math.min(n, last));

interface Contents {
	readonly program: Program;
	readonly aside: Cards;
	/** Les cartes placées par l'aide, en tête de leur section. */
	readonly locked: ReadonlySet<string>;
}

export class Round implements Contents {
	readonly program: Program;
	readonly aside: Cards;
	readonly locked: ReadonlySet<string>;
	private readonly shape: ProgramShape;

	private constructor(shape: ProgramShape, contents: Contents) {
		this.shape = shape;
		this.program = contents.program;
		this.aside = contents.aside;
		this.locked = contents.locked;
	}

	/** La tournée du début d'un niveau : toutes ses cartes, mélangées. */
	static deal(level: LevelSpec, random: Draw): Round {
		return new Round(new ProgramShape(level), {
			program: level.cards,
			aside: [],
			locked: new Set(),
		}).shuffle(random);
	}

	/** La section d'une carte : 0 pour le programme principal, puis une par routine. */
	sectionOf(id: string): number {
		return this.shape.sectionOf(id);
	}

	/** Une carte qu'on ne déplace pas : placée par l'aide, ou un en-tête. */
	isFixed(id: string): boolean {
		return (
			this.locked.has(id) ||
			this.program.some((card) => card.id === id && isHeader(card))
		);
	}

	/**
	 * Pose une carte à un endroit, à une position dans la liste affichée. La
	 * position est ramenée dans la section de la carte. Rend null si rien ne
	 * change : la carte ne peut pas bouger, ou elle est déjà là.
	 */
	move(id: string, place: Place, index: number): Round | null {
		const from = this.find(id);
		if (from === null || this.isFixed(id)) {
			return null;
		}
		const lists = { program: [...this.program], aside: [...this.aside] };
		const card = lists[from.place].splice(from.index, 1);
		// La carte retirée fait remonter celles qui la suivaient
		const same = from.place === place;
		const wanted = same && index > from.index ? index - 1 : index;
		const to = clamp(wanted, this.room(lists, place, id));
		lists[place].splice(to, 0, ...card);
		return same && to === from.index ? null : this.with(lists);
	}

	/** Mélange les cartes libres de chaque section, cartes de côté comprises. */
	shuffle(random: Draw): Round {
		const all = [...this.program, ...this.aside];
		const program = this.shape.assemble((section) => {
			const free = this.free(this.shape.inSection(all, section));
			const solution = this.free(this.shape.solutionIn(section));
			return [
				...this.lockedIn(this.program, section),
				...shuffleApart(free, solution, random),
			];
		});
		return this.with({ program, aside: [] });
	}

	/**
	 * L'aide : place et verrouille les k premières cartes de la solution, chacune
	 * en tête de sa section. Rend null si elles le sont déjà.
	 */
	lockFirst(k: number): Round | null {
		const placed = new Set(this.shape.firstCards(k).map((card) => card.id));
		if (placed.size <= this.locked.size) {
			return null;
		}
		const isPlaced = (card: CardSpec): boolean => placed.has(card.id);
		const program = this.shape.assemble((section) => [
			...this.shape.solutionIn(section).filter(isPlaced),
			...this.shape
				.inSection(this.program, section)
				.filter((card) => !isPlaced(card)),
		]);
		const aside = this.aside.filter((card) => !isPlaced(card));
		return this.with({ program, aside, locked: placed });
	}

	private with(change: Partial<Contents>): Round {
		const { program, aside, locked } = this;
		return new Round(this.shape, { program, aside, locked, ...change });
	}

	private find(id: string): { place: Place; index: number } | null {
		for (const place of ["program", "aside"] as const) {
			const index = this[place].findIndex((card) => card.id === id);
			if (index >= 0) {
				return { place, index };
			}
		}
		return null;
	}

	private free(cards: Cards): CardSpec[] {
		return cards.filter((card) => !this.locked.has(card.id));
	}

	private lockedIn(program: Program, section: number): CardSpec[] {
		return this.shape
			.inSection(program, section)
			.filter((card) => this.locked.has(card.id));
	}

	/** La première et la dernière position où une carte peut être posée. */
	private room(
		{ program, aside }: Pick<Contents, Place>,
		place: Place,
		id: string,
	): readonly [number, number] {
		if (place === "aside") {
			return [0, aside.length];
		}
		const section = this.sectionOf(id);
		const { start, end } = sectionsOf(program)[section] ?? {
			start: 0,
			end: program.length,
		};
		return [start + this.lockedIn(program, section).length, end];
	}
}
