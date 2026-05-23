const COLORS = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bd6', '#c77dff'];
const PIECE_COUNT = 90;
const DURATION_MS = 3200;

/**
 * @param {HTMLElement} container
 * @returns {{ stop: () => void }}
 */
export function runConfetti(container) {
  const pieces = [];
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  for (let i = 0; i < PIECE_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'anim-confetti-piece';
    const size = 6 + Math.random() * 8;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const left = Math.random() * width;
    const delay = Math.random() * 400;
    const duration = 2200 + Math.random() * 1400;
    const drift = (Math.random() - 0.5) * 120;

    el.style.cssText = `
      left: ${left}px;
      top: -12px;
      width: ${size}px;
      height: ${Math.random() > 0.5 ? size : size * 0.4}px;
      background: ${color};
      border-radius: ${Math.random() > 0.5 ? '2px' : '50%'};
      opacity: 0.95;
      animation: confetti-fall ${duration}ms ease-in ${delay}ms forwards;
      --drift: ${drift}px;
    `;
    container.appendChild(el);
    pieces.push(el);
  }

  if (!document.getElementById('confetti-keyframes')) {
    const style = document.createElement('style');
    style.id = 'confetti-keyframes';
    style.textContent = `
      @keyframes confetti-fall {
        0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(${height + 40}px) translateX(var(--drift)) rotate(720deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  let stopped = false;
  const timeout = setTimeout(() => cleanup(), DURATION_MS);

  function cleanup() {
    if (stopped) return;
    stopped = true;
    clearTimeout(timeout);
    pieces.forEach((p) => p.remove());
  }

  return { stop: cleanup };
}
