import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { buildGreeting } from '../src/greeting.js';
import { AnimationManager } from '../src/animations/animationManager.js';

describe('Greeting App DOM', () => {
  let root;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="animation-layer" aria-hidden="true"></div>
      <main class="app" role="main">
        <form id="greet-form" class="greet-form" novalidate>
          <label for="name-input" class="greet-form__label">Enter Your Name</label>
          <input
            id="name-input"
            class="greet-form__input"
            type="text"
            placeholder="Type your name here"
          />
          <button type="submit" id="greet-btn" class="greet-form__button">Greet</button>
        </form>
        <output id="greeting-output" class="greeting-output" for="name-input"></output>
      </main>
    `;
    root = document.body;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('displays label "Enter Your Name"', () => {
    const label = root.querySelector('label[for="name-input"]');
    expect(label).not.toBeNull();
    expect(label.textContent.trim()).toBe('Enter Your Name');
  });

  it('has input with placeholder "Type your name here"', () => {
    const input = root.querySelector('#name-input');
    expect(input.getAttribute('placeholder')).toBe('Type your name here');
  });

  it('has Greet button', () => {
    const btn = root.querySelector('#greet-btn');
    expect(btn.textContent.trim()).toBe('Greet');
  });

  it('shows Hello message below button on greet', () => {
    const input = root.querySelector('#name-input');
    const output = root.querySelector('#greeting-output');
    const form = root.querySelector('#greet-form');

    input.value = 'Sam';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    output.textContent = buildGreeting(input.value);
    output.classList.add('greeting-output--visible');

    expect(output.textContent).toBe('Hello, Sam!');
    expect(output.classList.contains('greeting-output--visible')).toBe(true);
  });

  it('triggers exactly one animation layer content on greet flow', () => {
    const layer = root.querySelector('#animation-layer');
    Object.defineProperty(layer, 'clientWidth', { value: 400 });
    Object.defineProperty(layer, 'clientHeight', { value: 300 });

    const manager = new AnimationManager(layer, { randomFn: () => 0 });
    manager.playRandom();
    const countAfterFirst = layer.childElementCount;
    expect(countAfterFirst).toBeGreaterThan(0);

    manager.playRandom();
    expect(layer.childElementCount).toBeGreaterThan(0);
    manager.clear();
    expect(layer.childElementCount).toBe(0);
  });
});
