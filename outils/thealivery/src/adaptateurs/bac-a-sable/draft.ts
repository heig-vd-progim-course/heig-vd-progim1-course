// Le brouillon du bac à sable, gardé dans le navigateur s'il le permet.

const KEY = "thealivery:bac-a-sable";

export function loadDraft(): string | null {
	try {
		return localStorage.getItem(KEY);
	} catch {
		return null;
	}
}

export function saveDraft(text: string): void {
	try {
		localStorage.setItem(KEY, text);
	} catch {
		// Pas de stockage : le brouillon n'est pas gardé
	}
}
