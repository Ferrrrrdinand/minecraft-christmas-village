import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  driftAmp: number;
  alpha: number;
  depth: number;
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const count = Math.min(140, Math.floor(window.innerWidth / 10));
    const flakes: Flake[] = Array.from({ length: count }, () => {
      const depth = 0.4 + Math.random() * 0.9;
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: 1.5 + depth * 2.2,
        speedY: (0.45 + Math.random() * 1.1) * depth,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: (0.3 + Math.random() * 0.8) * depth,
        alpha: 0.25 + depth * 0.55,
        depth,
      };
    });

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const f of flakes) {
        f.y += f.speedY;
        f.x += Math.sin(time + f.driftPhase) * f.driftAmp + 0.18 * f.depth;

        if (f.y > canvas.height + 10) {
          f.y = -10;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + 10) f.x = -10;
        if (f.x < -10) f.x = canvas.width + 10;

        // Soft glow for closer flakes, crisp snow body
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236, 246, 255, ${Math.min(0.92, f.alpha)})`;
        if (f.depth > 0.95) {
          ctx.shadowColor = 'rgba(200, 230, 255, 0.7)';
          ctx.shadowBlur = 6;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      animId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-50 h-full w-full" aria-hidden="true" />;
}
