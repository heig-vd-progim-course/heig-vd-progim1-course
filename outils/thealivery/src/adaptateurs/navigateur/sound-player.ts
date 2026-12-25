// Les bruitages du pack Ninja Adventure. Désactivés par défaut : une salle
// entière joue en même temps. Le choix vaut pour tout le site.

import type { Sound, SoundPort } from "../../application/ports.ts";
import { vendorUrl } from "./assets.ts";
import { soundPreference } from "./progress-store.ts";

const VOLUME = 0.5;

export class SoundPlayer implements SoundPort {
	private readonly cache = new Map<Sound, HTMLAudioElement>();
	private readonly listeners = new Set<() => void>();

	get on(): boolean {
		return soundPreference.get();
	}

	toggle(): void {
		soundPreference.set(!this.on);
		this.listeners.forEach((listener) => {
			listener();
		});
	}

	onChange(listener: () => void): () => void {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}

	play(sound: Sound): void {
		if (!this.on) {
			return;
		}
		const audio = this.load(sound);
		audio.currentTime = 0;
		audio.play().catch(() => {
			// Lecture refusée par le navigateur : on continue sans son
		});
	}

	private load(sound: Sound): HTMLAudioElement {
		const cached = this.cache.get(sound);
		if (cached !== undefined) {
			return cached;
		}
		const audio = new Audio(vendorUrl(`sons/${sound}.mp3`));
		audio.volume = VOLUME;
		this.cache.set(sound, audio);
		return audio;
	}
}
