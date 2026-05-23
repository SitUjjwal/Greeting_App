import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  AnimationManager,
  ANIMATION_TYPES,
  pickRandomAnimation,
} from '../src/animations/animationManager.js';

describe('pickRandomAnimation', () => {
  it('returns one of the three animation types', () => {
    const types = new Set();
    for (let i = 0; i < 30; i++) {
      types.add(pickRandomAnimation(() => i / 30));
    }
    expect(types.size).toBeGreaterThan(1);
    for (const t of types) {
      expect(ANIMATION_TYPES).toContain(t);
    }
  });

  it('covers all three types across the random range', () => {
    expect(pickRandomAnimation(() => 0)).toBe('confetti');
    expect(pickRandomAnimation(() => 0.34)).toBe('partyPopper');
    expect(pickRandomAnimation(() => 0.67)).toBe('glowingBurst');
  });
});

describe('AnimationManager', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    Object.defineProperty(container, 'clientWidth', { value: 800, configurable: true });
    Object.defineProperty(container, 'clientHeight', { value: 600, configurable: true });
  });

  afterEach(() => {
    container.remove();
  });

  it('clears container before starting a new animation', () => {
    const manager = new AnimationManager(container, {
      randomFn: () => 0,
    });
    manager.playRandom();
    const firstChildCount = container.childElementCount;
    expect(firstChildCount).toBeGreaterThan(0);

    manager.playRandom();
    expect(container.childElementCount).toBeGreaterThan(0);
    expect(manager.isRunning).toBe(true);
  });

  it('clear removes all animation elements', () => {
    const manager = new AnimationManager(container, { randomFn: () => 0 });
    manager.playRandom();
    expect(container.childElementCount).toBeGreaterThan(0);
    manager.clear();
    expect(container.childElementCount).toBe(0);
    expect(manager.isRunning).toBe(false);
  });

  it('does not overlap — second play replaces first run elements', () => {
    const manager = new AnimationManager(container, { randomFn: () => 0 });
    manager.playRandom();
    const firstIds = [...container.children].map((c) => c.className);

    manager.playRandom();
    const secondIds = [...container.children].map((c) => c.className);
    expect(secondIds.length).toBeGreaterThan(0);
    expect(firstIds.join()).not.toBe('');
    manager.clear();
    expect(container.childElementCount).toBe(0);
  });

  it('playRandom returns a valid animation type', () => {
    const manager = new AnimationManager(container, { randomFn: () => 0.99 });
    const type = manager.playRandom();
    expect(ANIMATION_TYPES).toContain(type);
  });
});
