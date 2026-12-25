// Créer des éléments HTML en une expression.

type Attributes = Readonly<Record<string, string | number | boolean>>;

function setAttributes(node: Element, attributes: Attributes): void {
	for (const [name, value] of Object.entries(attributes)) {
		// Un attribut booléen est présent ou absent, sans valeur
		if (value !== false) {
			node.setAttribute(name, value === true ? "" : String(value));
		}
	}
}

/** Un élément, ses attributs et son contenu. */
export function el<K extends keyof HTMLElementTagNameMap>(
	tag: K,
	attributes: Attributes = {},
	children: readonly (Node | string)[] = [],
): HTMLElementTagNameMap[K] {
	const node = document.createElement(tag);
	setAttributes(node, attributes);
	node.append(...children);
	return node;
}

/** Un élément SVG et ses attributs. */
export function svg<K extends keyof SVGElementTagNameMap>(
	tag: K,
	attributes: Attributes,
): SVGElementTagNameMap[K] {
	const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
	setAttributes(node, attributes);
	return node;
}

export function button(
	label: string,
	className: string,
	onClick: () => void,
): HTMLButtonElement {
	const node = el("button", { type: "button", class: className }, [label]);
	node.addEventListener("click", onClick);
	return node;
}

/**
 * Un bouton qui attend. Il garde le focus, que `disabled` ferait perdre à une
 * personne au clavier : c'est l'action qui doit refuser de se faire.
 */
export function setWaiting(node: HTMLButtonElement, waiting: boolean): void {
	node.setAttribute("aria-disabled", String(waiting));
}

/** Joue l'animation CSS d'une classe, même si elle vient de se terminer. */
export function replay(node: HTMLElement, className: string): void {
	node.classList.remove(className);
	// Mesurer l'élément oblige le navigateur à prendre en compte le retrait
	node.getBoundingClientRect();
	node.classList.add(className);
}
