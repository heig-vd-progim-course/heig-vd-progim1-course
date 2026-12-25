// Ce dont une partie a besoin, sans savoir qui le fournit : le navigateur
// aujourd'hui, un faux dans les tests.

/** Où la progression est mémorisée. */
export interface ProgressStore {
	getStars(levelId: string): number;
	setStars(levelId: string, stars: number): void;
}

export type Sound =
	| "move"
	| "turn"
	| "pick-up"
	| "deliver"
	| "jump"
	| "pond"
	| "hole"
	| "bump"
	| "fail"
	| "help"
	| "success";

/** Les bruitages. Le réglage vaut pour toute la page. */
export interface SoundPort {
	readonly on: boolean;
	toggle(): void;
	play(sound: Sound): void;
	/** Prévient quand le son est activé ou coupé. Rend de quoi se désabonner. */
	onChange(listener: () => void): () => void;
}
