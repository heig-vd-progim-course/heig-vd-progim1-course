// Le hasard des tests est toujours le même : un test qui passe passe toujours.
import { beforeEach, vi } from "vitest";

const SEED = 42;

beforeEach(() => {
	let state = SEED;
	vi.spyOn(Math, "random").mockImplementation(() => {
		state = (state * 16807) % 2147483647;
		return state / 2147483647;
	});
});
