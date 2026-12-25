// La progression et le choix du son, gardés dans le navigateur.

import type { ProgressStore } from "../../application/ports.ts";
import { read, write } from "./storage.ts";

export const localProgress: ProgressStore = {
	getStars(levelId) {
		const stars = Number(read(`stars:${levelId}`));
		return Number.isInteger(stars) && stars >= 0 && stars <= 3 ? stars : 0;
	},
	setStars(levelId, stars) {
		write(`stars:${levelId}`, String(stars));
	},
};

/** Une progression oubliée avec le niveau, pour essayer sans conséquence. */
export function fleetingProgress(): ProgressStore {
	const stars = new Map<string, number>();
	return {
		getStars: (levelId) => stars.get(levelId) ?? 0,
		setStars: (levelId, count) => {
			stars.set(levelId, count);
		},
	};
}

export const soundPreference = {
	get(): boolean {
		return read("son") === "oui";
	},
	set(on: boolean): void {
		write("son", on ? "oui" : "non");
	},
};
