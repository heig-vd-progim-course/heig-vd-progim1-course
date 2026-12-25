/**
 * Les couches de conception/jeu/05-architecture.md, vérifiées à chaque
 * `npm run check` : une couche ne connaît que celles du dessous.
 * @type {import('dependency-cruiser').IConfiguration}
 */
function never(name, comment, from, to) {
	return { name, comment, severity: "error", from, to };
}

module.exports = {
	forbidden: [
		never(
			"pas-de-cycle",
			"Deux modules qui se connaissent l'un l'autre n'en font qu'un.",
			{},
			{ circular: true },
		),
		never(
			"domaine-seul",
			"Le domaine ne dépend de rien, pas même d'un paquet npm.",
			{ path: "^src/domaine/" },
			{ pathNot: "^src/domaine/" },
		),
		never(
			"application-vers-domaine",
			"L'application ne connaît que le domaine.",
			{ path: "^src/application/" },
			{ pathNot: "^src/(application|domaine)/" },
		),
		never(
			"adaptateurs-sans-points-d-entree",
			"Un adaptateur ne connaît pas les points d'entrée.",
			{ path: "^src/adaptateurs/" },
			{ path: "^src/[^/]+\\.ts$" },
		),
		never(
			"codemirror-au-bac-a-sable",
			"CodeMirror pèse lourd : seul le bac à sable le charge.",
			{ path: "^src/", pathNot: "^src/sandbox\\.ts$" },
			{ path: "node_modules/(@codemirror|@lezer|codemirror)" },
		),
		never(
			"pas-d-orphelin",
			"Un module que personne n'importe est du code mort.",
			{ orphan: true, path: "^src/" },
			{},
		),
	],
	options: {
		tsPreCompilationDeps: true,
		tsConfig: { fileName: "tsconfig.json" },
		doNotFollow: { path: "node_modules" },
	},
};
