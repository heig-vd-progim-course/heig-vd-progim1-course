// Le localStorage du navigateur, sous le préfixe du jeu. Il peut être absent,
// refusé ou plein (navigation privée, cookies bloqués) : la valeur est alors
// gardée le temps de la page, sans erreur.

const PREFIX = "thealivery:";

/** Ce que le navigateur n'a pas voulu garder. */
const unsaved = new Map<string, string>();

export function read(key: string): string | null {
	try {
		return unsaved.get(key) ?? localStorage.getItem(PREFIX + key);
	} catch {
		return null;
	}
}

export function write(key: string, value: string): void {
	try {
		localStorage.setItem(PREFIX + key, value);
		unsaved.delete(key);
	} catch {
		unsaved.set(key, value);
	}
}
