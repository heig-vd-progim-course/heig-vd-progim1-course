// Le temps des animations. Une personne qui demande moins de mouvement voit
// directement le résultat.

export function reducedMotion(): boolean {
	return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function wait(ms: number): Promise<void> {
	return new Promise((resolve) => {
		setTimeout(resolve, reducedMotion() ? 0 : ms);
	});
}

/**
 * Appelle `draw` à chaque image avec l'avancement, de 0 à 1. La promesse est
 * tenue après l'image finale.
 */
export function animate(
	ms: number,
	draw: (progress: number) => void,
): Promise<void> {
	const duration = reducedMotion() ? 0 : ms;
	const start = performance.now();
	return new Promise((resolve) => {
		const step = (now: number): void => {
			const progress =
				duration === 0 ? 1 : Math.min(1, (now - start) / duration);
			draw(progress);
			if (progress < 1) {
				requestAnimationFrame(step);
			} else {
				resolve();
			}
		};
		requestAnimationFrame(step);
	});
}
