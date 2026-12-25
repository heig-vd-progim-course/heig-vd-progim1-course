// Le français, pour les phrases du jeu.

/** « 1 tasse », « 3 tasses ». */
export function plural(n: number, noun: string): string {
	return `${String(n)} ${noun}${n > 1 ? "s" : ""}`;
}

/** Ce qui reste à faire : « une maison à livrer et des feuilles à ramasser ». */
export function remaining(houses: number, leaves: number): string {
	const parts: string[] = [];
	if (houses > 0) {
		parts.push(
			houses === 1
				? "une maison à livrer"
				: `${String(houses)} maisons à livrer`,
		);
	}
	if (leaves > 0) {
		parts.push("des feuilles à ramasser");
	}
	return parts.join(" et ");
}
