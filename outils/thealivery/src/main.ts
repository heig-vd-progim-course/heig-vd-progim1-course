// Point d'entrée de docs/javascripts/thealivery.js : trouve les niveaux de la
// page (div.thealivery) et les démarre. Charge le bac à sable seulement sur
// la page qui en contient un.

import { readLevel } from "./adaptateurs/lecture/level-reader.ts";
import { scriptUrl } from "./adaptateurs/navigateur/assets.ts";
import { mountLevel } from "./adaptateurs/mount.ts";
import { Residents } from "./adaptateurs/residents.ts";

const levels = new Residents();

function setupLevels(): void {
	const usedIds = new Set<string>();
	levels.settle("div.thealivery", (element) => {
		const raw = readLevel(element);
		const mounted = mountLevel(element, raw, {
			usedIds: new Set(usedIds),
		});
		if (raw.id !== null) {
			usedIds.add(raw.id.trim());
		}
		return mounted;
	});
	if (
		document.querySelector(".thealivery-sandbox") !== null &&
		!("TheaSandbox" in window)
	) {
		const script = document.createElement("script");
		script.src = scriptUrl("thealivery-sandbox.js");
		document.head.append(script);
	}
}

declare global {
	interface Window {
		document$?: { subscribe(callback: () => void): void };
	}
}

// Avec la navigation instantanée, `document$` émet à chaque changement de page
if (window.document$ !== undefined) {
	window.document$.subscribe(setupLevels);
} else if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", setupLevels);
} else {
	setupLevels();
}
