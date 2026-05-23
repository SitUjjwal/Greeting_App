import { runConfetti } from './confetti.js';
import { runPartyPopper } from './partyPopper.js';
import { runGlowingBurst } from './glowingBurst.js';

export const ANIMATION_TYPES = ['confetti', 'partyPopper', 'glowingBurst'];

const RUNNERS = {
  confetti: runConfetti,
  partyPopper: runPartyPopper,
  glowingBurst: runGlowingBurst,
};

/**
 * @param {() => number} randomFn returns 0..1
 * @returns {keyof typeof RUNNERS}
 */
export function pickRandomAnimation(randomFn = Math.random) {
  const index = Math.floor(randomFn() * ANIMATION_TYPES.length);
  return ANIMATION_TYPES[index];
}

export class AnimationManager {
  /** @type {HTMLElement | null} */
  #container = null;
  /** @type {{ stop: () => void } | null} */
  #activeRun = null;
  /** @type {() => number} */
  #randomFn;

  /**
   * @param {HTMLElement} container
   * @param {{ randomFn?: () => number }} [options]
   */
  constructor(container, options = {}) {
    this.#container = container;
    this.#randomFn = options.randomFn ?? Math.random;
  }

  /** Clears any running animation immediately. */
  clear() {
    if (this.#activeRun) {
      this.#activeRun.stop();
      this.#activeRun = null;
    }
    if (this.#container) {
      this.#container.replaceChildren();
    }
  }

  /**
   * Stops the current animation, clears the layer, then runs one random effect.
   * @returns {string} animation type id
   */
  playRandom() {
    this.clear();
    const type = pickRandomAnimation(this.#randomFn);
    const runner = RUNNERS[type];
    if (runner && this.#container) {
      this.#activeRun = runner(this.#container);
    }
    return type;
  }

  get isRunning() {
    return this.#activeRun !== null;
  }
}
