const POPPER_COLORS = ['#ff4757', '#ffa502', '#2ed573', '#1e90ff', '#ff6348', '#ff9ff3'];
const STREAM_COUNT = 48;
const DURATION_MS = 2800;

/**
 * @param {HTMLElement} container
 * @returns {{ stop: () => void }}
 */
export function runPartyPopper(container) {
  const streams = [];
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
  const cx = width / 2;
  const cy = height * 0.55;

  for (let i = 0; i < STREAM_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'anim-popper-stream';
    const angle = (Math.PI * 2 * i) / STREAM_COUNT + (Math.random() - 0.5) * 0.3;
    const speed = 180 + Math.random() * 220;
    const dx = Math.cos(angle) * speed;
    const dy = Math.sin(angle) * speed - 80;
    const color = POPPER_COLORS[Math.floor(Math.random() * POPPER_COLORS.length)];
    const w = 4 + Math.random() * 5;
    const h = 14 + Math.random() * 18;
    const duration = 1600 + Math.random() * 900;

    el.style.cssText = `
      left: ${cx}px;
      top: ${cy}px;
      width: ${w}px;
      height: ${h}px;
      background: linear-gradient(${color}, transparent);
      transform-origin: center bottom;
      opacity: 1;
      animation: popper-burst ${duration}ms cubic-bezier(0.2, 0.8, 0.3, 1) forwards;
      --dx: ${dx}px;
      --dy: ${dy}px;
      --rot: ${(angle * 180) / Math.PI}deg;
    `;
    container.appendChild(el);
    streams.push(el);
  }

  if (!document.getElementById('popper-keyframes')) {
    const style = document.createElement('style');
    style.id = 'popper-keyframes';
    style.textContent = `
      @keyframes popper-burst {
        0% {
          transform: translate(-50%, -50%) rotate(var(--rot)) scale(0.3);
          opacity: 1;
        }
        70% { opacity: 1; }
        100% {
          transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) rotate(calc(var(--rot) + 180deg)) scale(0.6);
          opacity: 0;
        }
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
    streams.forEach((s) => s.remove());
  }

  return { stop: cleanup };
}
