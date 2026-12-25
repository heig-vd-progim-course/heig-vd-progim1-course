// Le brouillon du bac à sable, gardé dans le navigateur s'il le permet.

import { read, write } from "../navigateur/storage.ts";

const KEY = "bac-a-sable";

export const loadDraft = (): string | null => read(KEY);

export const saveDraft = (text: string): void => {
	write(KEY, text);
};
