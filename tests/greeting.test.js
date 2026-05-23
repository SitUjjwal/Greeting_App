import { describe, it, expect } from 'vitest';
import { buildGreeting } from '../src/greeting.js';

describe('buildGreeting', () => {
  it('returns Hello with the entered name', () => {
    expect(buildGreeting('Alice')).toBe('Hello, Alice!');
    expect(buildGreeting('  Bob  ')).toBe('Hello, Bob!');
  });

  it('returns a friendly default when name is empty', () => {
    expect(buildGreeting('')).toBe('Hello, friend!');
    expect(buildGreeting('   ')).toBe('Hello, friend!');
  });
});
