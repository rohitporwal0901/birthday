import { useEffect, useRef } from 'react';

const ROMANTIC_COLORS = [
  '#fb7185',
  '#f43f5e',
  '#fda4af',
  '#fbbf24',
  '#fef08a',
  '#e879f9',
  '#fbcfe8',
];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function drawHeart(ctx, size) {
  const s = size * 0.6;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(s * 0.1, -s * 0.4, s * 1.15, -s * 0.3, s * 1.15, s * 0.35);
  ctx.bezierCurveTo(s * 1.15, s * 0.9, s * 0.45, s * 1.25, 0, s * 1.65);
  ctx.bezierCurveTo(-s * 0.45, s * 1.25, -s * 1.15, s * 0.9, -s * 1.15, s * 0.35);
  ctx.bezierCurveTo(-s * 1.15, -s * 0.3, -s * 0.1, -s * 0.4, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
}

function drawPetal(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.85, -size * 0.5, size * 0.75, size * 0.7, 0, size);
  ctx.bezierCurveTo(-size * 0.75, size * 0.7, -size * 0.85, -size * 0.5, 0, -size);
  ctx.closePath();
  ctx.fill();
}

function drawSparkle(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.lineTo(s * 0.28, -s * 0.28);
  ctx.lineTo(s, 0);
  ctx.lineTo(s * 0.28, s * 0.28);
  ctx.lineTo(0, s);
  ctx.lineTo(-s * 0.28, s * 0.28);
  ctx.lineTo(-s, 0);
  ctx.lineTo(-s * 0.28, -s * 0.28);
  ctx.closePath();
  ctx.fill();
}

export default function ParticleCanvas({ mode = 'petals', active = true }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const sparkles = Array.from({ length: 30 }, () => ({
      x: randomBetween(0, canvas.width),
      y: randomBetween(-50, canvas.height),
      vx: randomBetween(-0.3, 0.3),
      vy: randomBetween(0.4, 1.1),
      size: randomBetween(3, 6.5),
      alpha: randomBetween(0.25, 0.75),
      rot: randomBetween(0, 360),
      rs: randomBetween(-0.8, 0.8),
      hue: [340, 45, 320, 350][Math.floor(Math.random() * 4)],
    }));

    const romanticConfetti =
      mode === 'confetti'
        ? Array.from({ length: 95 }, (_, idx) => {
            const types = ['heart', 'petal', 'ribbon', 'sparkle'];
            return {
              x: randomBetween(0, canvas.width),
              y: randomBetween(-canvas.height * 0.3, canvas.height),
              vx: randomBetween(-0.9, 0.9),
              vy: randomBetween(1.1, 2.8),
              swayPhase: randomBetween(0, Math.PI * 2),
              swaySpeed: randomBetween(0.02, 0.05),
              size: randomBetween(6, 12),
              color: ROMANTIC_COLORS[idx % ROMANTIC_COLORS.length],
              rot: randomBetween(0, 360),
              rs: randomBetween(-2.2, 2.2),
              shape: types[idx % types.length],
              alpha: randomBetween(0.65, 0.95),
            };
          })
        : [];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      sparkles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.y * 0.012) * 0.3;
        p.rot += p.rs;
        if (p.y > canvas.height + 20) {
          p.y = randomBetween(-40, -10);
          p.x = randomBetween(0, canvas.width);
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = p.alpha * (0.6 + 0.4 * Math.sin(Date.now() * 0.002 + p.x));
        ctx.fillStyle = `hsla(${p.hue}, 90%, 78%, 1)`;
        ctx.shadowColor = `hsla(${p.hue}, 90%, 72%, 0.85)`;
        ctx.shadowBlur = 8;
        drawSparkle(ctx, p.size);
        ctx.restore();
      });

      romanticConfetti.forEach((c) => {
        c.swayPhase += c.swaySpeed;
        c.x += c.vx + Math.sin(c.swayPhase) * 0.85;
        c.y += c.vy;
        c.rot += c.rs;

        if (c.y > canvas.height + 24) {
          c.y = randomBetween(-60, -15);
          c.x = randomBetween(0, canvas.width);
        }
        if (c.x < -20) c.x = canvas.width + 15;
        if (c.x > canvas.width + 20) c.x = -15;

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate((c.rot * Math.PI) / 180);
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        ctx.shadowColor = c.color;
        ctx.shadowBlur = 10;

        if (c.shape === 'heart') {
          drawHeart(ctx, c.size * 0.72);
        } else if (c.shape === 'petal') {
          drawPetal(ctx, c.size * 0.75);
        } else if (c.shape === 'sparkle') {
          drawSparkle(ctx, c.size * 0.68);
        } else {
          ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2.2);
        }
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [active, mode]);

  return <canvas ref={canvasRef} className="fx-canvas" />;
}
