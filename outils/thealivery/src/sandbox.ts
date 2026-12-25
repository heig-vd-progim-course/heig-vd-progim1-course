// Point d'entrée de docs/javascripts/thealivery-sandbox.js : le bac à sable.
// Un éditeur CodeMirror pour écrire un niveau en Markdown, et le jeu qui se
// met à jour à chaque modification. Chargé par thealivery.js, seulement sur
// la page qui contient un div.thealivery-sandbox.

import {
	defaultKeymap,
	history,
	historyKeymap,
	indentWithTab,
} from "@codemirror/commands";
import { markdown } from "@codemirror/lang-markdown";
import { syntaxHighlighting } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import {
	EditorView,
	drawSelection,
	highlightActiveLine,
	keymap,
	lineNumbers,
} from "@codemirror/view";
import { classHighlighter } from "@lezer/highlight";
import { loadDraft, saveDraft } from "./adaptateurs/bac-a-sable/draft.ts";
import { Preview } from "./adaptateurs/bac-a-sable/preview.ts";
import { button, el } from "./adaptateurs/navigateur/dom.ts";
import { Residents, type Mounted } from "./adaptateurs/residents.ts";
import { EXAMPLE } from "./sandbox-example.ts";

/** Le temps sans frappe avant de rejouer le niveau, en millisecondes. */
const TYPING_PAUSE = 500;

/** Appelle `action` quand le texte n'a plus changé depuis un moment. */
function afterTyping(action: (text: string) => void) {
	let timer = 0;
	return EditorView.updateListener.of(({ docChanged, state }) => {
		if (docChanged) {
			clearTimeout(timer);
			timer = window.setTimeout(() => {
				action(state.doc.toString());
			}, TYPING_PAUSE);
		}
	});
}

function createEditor(
	parent: HTMLElement,
	doc: string,
	onChange: (text: string) => void,
): EditorView {
	return new EditorView({
		parent,
		state: EditorState.create({
			doc,
			extensions: [
				lineNumbers(),
				history(),
				drawSelection(),
				highlightActiveLine(),
				keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab]),
				markdown(),
				syntaxHighlighting(classHighlighter),
				EditorView.lineWrapping,
				EditorView.contentAttributes.of({ "aria-label": "Niveau en Markdown" }),
				afterTyping(onChange),
			],
		}),
	});
}

function setup(root: HTMLElement): Mounted {
	const text = loadDraft() ?? EXAMPLE;
	const preview = new Preview();
	const refresh = (source: string): void => {
		saveDraft(source);
		// La page a pu être quittée depuis la dernière frappe
		if (root.isConnected) {
			preview.show(source);
		}
	};
	const editorBox = el("div", { class: "tl-sandbox-editor" });
	const editor = createEditor(editorBox, text, refresh);
	const restore = button("Revenir à l'exemple", "tl-chip", () => {
		editor.dispatch({
			changes: { from: 0, to: editor.state.doc.length, insert: EXAMPLE },
		});
	});
	const tools = el("div", { class: "tl-sandbox-tools" }, [restore]);
	root.replaceChildren(tools, editorBox, preview.element);
	refresh(text);
	return {
		destroy: () => {
			editor.destroy();
			preview.destroy();
		},
	};
}

const sandboxes = new Residents();

function setupAll(): void {
	sandboxes.settle(".thealivery-sandbox", setup);
}

declare global {
	interface Window {
		TheaSandbox?: { setupAll: () => void };
	}
}

window.TheaSandbox = { setupAll };
if (window.document$ !== undefined) {
	window.document$.subscribe(setupAll);
} else {
	setupAll();
}
