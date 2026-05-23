import { buildGreeting } from './greeting.js';
import { AnimationManager } from './animations/animationManager.js';

const form = document.getElementById('greet-form');
const nameInput = document.getElementById('name-input');
const greetingOutput = document.getElementById('greeting-output');
const animationLayer = document.getElementById('animation-layer');

const animationManager = new AnimationManager(animationLayer);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = buildGreeting(nameInput.value);
  greetingOutput.textContent = message;
  greetingOutput.classList.add('greeting-output--visible');
  animationManager.playRandom();
});

export { buildGreeting, animationManager };
