// Dessine le code tel qu'il est, dans conception/jeu/diagrammes/<dossier>/ :
// - classes.svg et une image par couche, avec tplant et ses associations ;
// - modules.svg, qui importe qui, avec dependency-cruiser.
// tplant oublie dans quel fichier vit chaque déclaration, et écrit les
// fonctions hors de toute classe, ce que PlantUML refuse. Ici, chaque fichier
// devient un paquet, et ses fonctions sont réunies dans une boîte « module ».
// Le rendu se fait en local, avec l'image Docker de PlantUML du dépôt : aucun
// diagramme n'est envoyé à un serveur public.
// Usage : npm run diagrams -- <dossier>
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import process from "node:process";

const name = process.argv[2] ?? "actuel";
const root = resolve("../../conception/jeu/diagrammes");
const folder = resolve(root, name);
mkdirSync(folder, { recursive: true });

const run = (command, args) =>
	execFileSync(command, args, { encoding: "utf8", maxBuffer: 1e8 });
const alias = (file) => file.replaceAll(/\W/gu, "_");

const RELATION = /^\w+ (?:"[^"]*" )?(?:-->|--\|>|\.\.\|>|<\|--|<\|\.\.)/u;
const DECLARATION = /^(?:\+|(?:abstract )?(?:class|interface|enum) )(\w+)/u;

/** Découpe la sortie de tplant : une déclaration par bloc, et les relations. */
function parse(output) {
	const blocks = [];
	const relations = [];
	let open = false;
	for (const line of output.split("\n")) {
		if (RELATION.test(line)) {
			relations.push(line);
		} else if (open) {
			blocks.at(-1).lines.push(line);
			open = line !== "}";
		} else if (DECLARATION.test(line)) {
			blocks.push({ name: DECLARATION.exec(line)[1], lines: [line] });
			open = !line.startsWith("+") && line.endsWith("{");
		}
	}
	return { blocks, relations };
}

const { blocks, relations } = parse(
	run("npx", ["tplant", "-A", "-p", ".", "-i", "src/**/*.ts"]),
);

/** Le paquet d'un fichier : les déclarations de tplant qui y sont écrites. */
function drawModule(file) {
	const source = readFileSync(resolve("src", file), "utf8");
	const declared = source.matchAll(
		/^(?:export )?(?:async )?(?:abstract )?(?:function|class|interface|enum) (\w+)/gmu,
	);
	const mine = [...declared].flatMap(([, declaration]) => {
		const k = blocks.findIndex((block) => block.name === declaration);
		return k < 0 ? [] : blocks.splice(k, 1);
	});
	const functions = mine.filter((block) => block.lines[0].startsWith("+"));
	const types = mine.filter((block) => !functions.includes(block));
	const box = [
		`class "${file}" as ${alias(file)} << (M,#f2c14e) module >> {`,
		...functions.flatMap((block) => block.lines),
		"}",
	];
	return {
		file,
		names: types.map((block) => block.name),
		lines: [
			`package "${file.replace(".ts", "")}" {`,
			...(functions.length > 0 ? box : []),
			...types.flatMap((block) => block.lines),
			"}",
		],
	};
}

const modules = readdirSync("src", { recursive: true, withFileTypes: true })
	.filter((entry) => entry.isFile())
	.map((entry) => relative("src", resolve(entry.parentPath, entry.name)))
	.sort((a, b) => a.localeCompare(b))
	.map(drawModule);

function write(title, body) {
	const lines = [
		"@startuml",
		`title ${name} : ${title}`,
		"left to right direction",
		"skinparam packageStyle rectangle",
		...body,
		"@enduml",
		"",
	];
	writeFileSync(resolve(folder, `${title}.puml`), lines.join("\n"));
}

for (const [title, prefix] of [
	["classes", ""],
	["domaine", "domaine/"],
	["application", "application/"],
	["adaptateurs", "adaptateurs/"],
]) {
	const drawn = modules.filter((module) => module.file.startsWith(prefix));
	const names = new Set(drawn.flatMap((module) => module.names));
	write(title, [
		...drawn.flatMap((module) => module.lines),
		...relations.filter((line) => {
			const words = line.split(" ");
			return names.has(words[0]) && names.has(words.at(-1));
		}),
	]);
}

const cruise = JSON.parse(
	run("npx", [
		"depcruise",
		"src",
		"--include-only",
		"^src",
		"--output-type",
		"json",
	]),
);
const folders = new Map();
for (const module of cruise.modules) {
	const path = dirname(module.source);
	folders.set(path, [...(folders.get(path) ?? []), module]);
}
write("modules", [
	...[...folders].flatMap(([path, inside]) => [
		`package "${path}" {`,
		...inside.map(
			({ source }) =>
				`[${source.slice(path.length + 1, -3)}] as ${alias(source)}`,
		),
		"}",
	]),
	...cruise.modules.flatMap(({ source, dependencies }) =>
		dependencies.map(
			({ resolved }) => `${alias(source)} --> ${alias(resolved)}`,
		),
	),
]);

run("docker", [
	"run",
	"--rm",
	`--volume=${root}:/data`,
	"--user",
	`${process.getuid()}:${process.getgid()}`,
	"--env",
	"_JAVA_OPTIONS=-Duser.home=/tmp",
	"--env",
	"PLANTUML_LIMIT_SIZE=16384",
	"plantuml/plantuml:1.2026",
	process.env.FORMAT === "png" ? "-tpng" : "-tsvg",
	"-nbthread",
	"auto",
	"-nometadata",
	`${name}/*.puml`,
]);
