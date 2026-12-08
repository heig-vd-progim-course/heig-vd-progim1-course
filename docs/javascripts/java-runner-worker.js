// Exécute un programme Java déjà compilé par TeaVM, voir `java-runner.js`.
//
// Ce script tourne dans un Web Worker : un fil d'exécution séparé de la page.
// Si le programme ne s'arrête pas (une boucle infinie), la page reste
// utilisable et peut tuer le worker avec `terminate()`. Sur la page elle-même,
// une boucle infinie gèlerait l'onglet entier.
//
// Messages reçus : { bytes, args }, le module WebAssembly et les lignes de la
// zone Entrée, passées comme arguments au lanceur.
//
// Messages envoyés :
// - { type: "output", text } : un morceau de sortie, envoyé au fil de l'eau ;
// - { type: "done" } : le programme s'est terminé normalement ;
// - { type: "need-input" } : `IO.readln` n'a plus de ligne à lire ;
// - { type: "exception" } : une exception Java non rattrapée, déjà affichée
//   par le lanceur ;
// - { type: "trap" } : un arrêt de WebAssembly, affiché ici sous le nom de
//   l'exception Java correspondante ;
// - { type: "error", message } : tout autre arrêt.

import { load } from "../vendor/teavm/compiler.wasm-runtime.js";

// Messages lancés par `java-runner/IO.java` et
// `java-runner/__ProgimLauncher.java`
const NEED_INPUT = "__PROGIM_NEED_INPUT__";
const UNCAUGHT = "__PROGIM_UNCAUGHT__";

// Les arrêts de WebAssembly, dont le texte dépend du navigateur. Depuis la
// version de TeaVM du 8 décembre 2026, seul le débordement de pile arrive
// ici ; les autres lignes restent par prudence. Les messages sont ceux du JDK
// quand ils ne dépendent pas des valeurs.
const TRAPS = [
	[
		/(divide|division|remainder) by zero/i,
		"java.lang.ArithmeticException: / by zero",
	],
	[/out of bounds/i, "java.lang.ArrayIndexOutOfBoundsException"],
	[/null/i, "java.lang.NullPointerException"],
	[/call stack|recursion|stack size/i, "java.lang.StackOverflowError"],
];

// La sortie est envoyée par paquets, pas caractère par caractère : un message
// par caractère saturerait la page
const FLUSH_SIZE = 4096;
const FLUSH_DELAY_MS = 100;

self.onmessage = async (event) => {
	const { bytes, args } = event.data;

	let buffer = "";
	let lastFlush = Date.now();

	function flush() {
		if (buffer !== "") {
			self.postMessage({ type: "output", text: buffer });
			buffer = "";
		}
		lastFlush = Date.now();
	}

	function put(code) {
		buffer += String.fromCharCode(code);
		if (
			buffer.length >= FLUSH_SIZE ||
			(code === 10 && Date.now() - lastFlush >= FLUSH_DELAY_MS)
		) {
			flush();
		}
	}

	try {
		const program = await load(bytes, {
			installImports(imports) {
				imports.teavmConsole.putcharStdout = put;
				imports.teavmConsole.putcharStderr = put;
			},
		});
		await program.exports.main(args);
		flush();
		self.postMessage({ type: "done" });
	} catch (error) {
		flush();
		const message = error && error.message ? error.message : String(error);
		const trap = TRAPS.find(([pattern]) => pattern.test(message));
		if (message.includes(NEED_INPUT)) {
			self.postMessage({ type: "need-input" });
		} else if (message.includes(UNCAUGHT)) {
			self.postMessage({ type: "exception" });
		} else if (trap) {
			self.postMessage({
				type: "output",
				text: 'Exception in thread "main" ' + trap[1] + "\n",
			});
			self.postMessage({ type: "trap" });
		} else {
			self.postMessage({ type: "error", message: message });
		}
	}
};
