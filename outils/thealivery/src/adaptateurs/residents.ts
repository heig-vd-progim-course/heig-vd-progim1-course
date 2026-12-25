// Ce qui vit dans la page. Avec la navigation instantanée de Zensical, le
// contenu change sans que la page soit rechargée : ce qui est parti doit
// s'arrêter, ce qui arrive doit démarrer.

export interface Mounted {
	destroy(): void;
}

export class Residents {
	private readonly mounted = new Map<HTMLElement, Mounted>();

	/** Arrête ce qui a quitté la page, puis monte chaque nouvel élément. */
	settle(selector: string, mount: (element: HTMLElement) => Mounted): void {
		this.mounted.forEach((resident, element) => {
			if (!element.isConnected) {
				resident.destroy();
				this.mounted.delete(element);
			}
		});
		document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
			if (!this.mounted.has(element)) {
				this.mounted.set(element, mount(element));
			}
		});
	}
}
