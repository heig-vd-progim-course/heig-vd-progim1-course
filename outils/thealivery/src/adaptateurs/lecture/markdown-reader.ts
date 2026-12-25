// Lecture d'un niveau dans sa source Markdown, telle que l'enseignant l'écrit.
// Toutes les listes sont lues, routines comprises. Sert au bac à sable, et plus
// tard à vérifier tous les niveaux du site sans navigateur. Le format est
// celui de conception/jeu/05-architecture.md.

import type { RawLevel } from "../../domaine/validation.ts";

const DIV = /<div\s[^>]*>/gu;
const LEVEL_CLASS = 'class="thealivery"';
const DATA_ID = /data-id="([^"]*)"/u;
const FENCE = /^(`{3,}|~{3,})\s*\w*$/u;
const ITEM = /^\s*(?:\d+[.)]|[-*+])\s+(\S.*)?$/u;

/** Un bloc de code ouvert : ce qui le ferme, et ses lignes. */
interface Fence {
	readonly marker: string;
	readonly lines: string[];
}

/** Lit un texte ligne par ligne, et range ce qu'il trouve. */
class BlockReader {
	readonly grids: string[] = [];
	readonly cards: string[] = [];
	readonly paragraphs: string[] = [];
	private paragraph: string[] = [];
	private fence: Fence | null = null;

	read(text: string): void {
		text.split("\n").forEach((line) => {
			if (this.fence === null) {
				this.readText(line);
			} else {
				this.readCode(line, this.fence);
			}
		});
		this.endParagraph();
	}

	private readCode(line: string, { marker, lines }: Fence): void {
		if (line.trim().startsWith(marker)) {
			this.grids.push(lines.join("\n"));
			this.fence = null;
		} else {
			lines.push(line);
		}
	}

	private readText(line: string): void {
		const text = line.trim();
		const marker = FENCE.exec(text)?.[1];
		const item = ITEM.exec(line);
		if (marker === undefined && item === null && text !== "") {
			this.paragraph.push(text);
			return;
		}
		this.endParagraph();
		if (marker !== undefined) {
			this.fence = { marker, lines: [] };
		} else if (item !== null) {
			this.cards.push(item[1] ?? "");
		}
	}

	private endParagraph(): void {
		if (this.paragraph.length > 0) {
			this.paragraphs.push(this.paragraph.join(" "));
		}
		this.paragraph = [];
	}
}

/** Le contenu du premier bloc div.thealivery, ou tout le texte sans bloc. */
function findBlock(
	source: string,
	fallbackId: string,
): { readonly id: string | null; readonly body: string } {
	const open = [...source.matchAll(DIV)].find(([tag]) =>
		tag.includes(LEVEL_CLASS),
	);
	if (open === undefined) {
		return { id: fallbackId, body: source };
	}
	const [tag] = open;
	const start = open.index + tag.length;
	const [body = ""] = source.slice(start).split("</div>", 1);
	return { id: DATA_ID.exec(tag)?.[1] ?? null, body };
}

/**
 * Lit le premier niveau d'un texte Markdown. Sans balise div.thealivery, tout
 * le texte est lu comme un niveau, avec l'identifiant donné.
 */
export function readMarkdownLevel(
	source: string,
	fallbackId: string,
): RawLevel {
	const { id, body } = findBlock(source, fallbackId);
	const reader = new BlockReader();
	reader.read(body);
	const { grids, cards, paragraphs } = reader;
	return { id, instruction: paragraphs[0] ?? "", grids, cards };
}
