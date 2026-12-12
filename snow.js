(function initSnow() {
  const canvas = document.getElementById('snowCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const W = () => window.innerWidth;
  const H = () => window.innerHeight;

  const FLAKES = 250;
  const flakes = [];

  function createFlake(initial = false) {
    return {
      x: Math.random() * W(),
      y: initial ? Math.random() * H() : -10 - Math.random() * 40,
      r: 1 + Math.random() * 2.5,
      speed: 1.2 + Math.random() * 2.8,
      drift: (Math.random() - 0.5) * 0.4,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.005 + Math.random() * 0.015,
      opacity: 0.4 + Math.random() * 0.6
    };
  }

  for (let i = 0; i < FLAKES; i++) flakes.push(createFlake(true));

  function tick() {
    ctx.clearRect(0, 0, W(), H());

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];

      f.swayPhase += f.swaySpeed;
      f.x += f.drift + Math.sin(f.swayPhase) * 0.4;
      f.y += f.speed;

      // Ушла за низ — перерождаемся сверху (без накопления)
      if (f.y - f.r > H()) { flakes[i] = createFlake(false); continue; }
      if (f.x < -10) f.x = W() + 10;
      if (f.x > W() + 10) f.x = -10;

      const fluffR = f.r * 2.4;

      ctx.globalAlpha = f.opacity * 0.45;
      const haloGrad = ctx.createRadialGradient(f.x, f.y, f.r * 0.5, f.x, f.y, fluffR);
      haloGrad.addColorStop(0, 'rgba(70, 100, 140, 0.55)');
      haloGrad.addColorStop(0.6, 'rgba(70, 100, 140, 0.15)');
      haloGrad.addColorStop(1, 'rgba(70, 100, 140, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, fluffR, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = f.opacity;
      const fluffGrad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, fluffR);
      fluffGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      fluffGrad.addColorStop(0.35, 'rgba(255, 255, 255, 0.85)');
      fluffGrad.addColorStop(0.7, 'rgba(255, 255, 255, 0.3)');
      fluffGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = fluffGrad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, fluffR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
