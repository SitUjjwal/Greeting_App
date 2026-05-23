const GLOW_COLORS = ['#7c5cff', '#5b8def', '#ff6bd6', '#4ade80', '#ffd93d'];
const RING_COUNT = 5;
const DURATION_MS = 3000;

/**
 * @param {HTMLElement} container
 * @returns {{ stop: () => void }}
 */
export function runGlowingBurst(container) {
  const rings = [];
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
  const cx = width / 2;
  const cy = height / 2;

  for (let i = 0; i < RING_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'anim-glow';
    const color = GLOW_COLORS[i % GLOW_COLORS.length];
    const delay = i * 180;
    const size = 80 + i * 60;

    el.style.cssText = `
      left: ${cx}px;
      top: ${cy}px;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, ${color}88 0%, ${color}22 40%, transparent 70%);
      box-shadow: 0 0 40px ${color}, 0 0 80px ${color}66;
      opacity: 0;
      animation: glow-burst 2.2s ease-out ${delay}ms forwards;
    `;
    container.appendChild(el);
    rings.push(el);
  }

  const sparks = 24;
  for (let i = 0; i < sparks; i++) {
    const el = document.createElement('div');
    el.className = 'anim-glow';
    const angle = (Math.PI * 2 * i) / sparks;
    const dist = 120 + Math.random() * 80;
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist;
    const color = GLOW_COLORS[Math.floor(Math.random() * GLOW_COLORS.length)];
    const size = 12 + Math.random() * 16;

    el.style.cssText = `
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, #fff 0%, ${color} 50%, transparent 100%);
      box-shadow: 0 0 20px ${color};
      opacity: 0;
      animation: glow-spark 1.8s ease-out ${Math.random() * 200}ms forwards;
    `;
    container.appendChild(el);
    rings.push(el);
  }

  if (!document.getElementById('glow-keyframes')) {
    const style = document.createElement('style');
    style.id = 'glow-keyframes';
    style.textContent = `
      @keyframes glow-burst {
        0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0.9; }
        100% { transform: translate(-50%, -50%) scale(3.5); opacity: 0; }
      }
      @keyframes glow-spark {
        0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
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
    rings.forEach((r) => r.remove());
  }

  return { stop: cleanup };
}
