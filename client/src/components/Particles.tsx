import { useEffect, useRef } from 'react';
import { useStore } from '../store';

/**
 * Bright white-gray particles for Home screen.
 * Lots of them, clearly visible, slow floating dust/snow feel.
 */
export function HomeParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dk = useStore(s => s.theme === 'dark');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf: number;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const count = 70;
    const dots: { x:number; y:number; r:number; vy:number; vx:number; o:number; phase:number }[] = [];
    for (let i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.2 + 0.6,
        vy: -(Math.random() * 0.18 + 0.06),
        vx: (Math.random() - 0.5) * 0.1,
        o: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.003;
      for (const p of dots) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.8 + p.phase) * 0.12;
        if (p.y < -12) { p.y = canvas.height + 12; p.x = Math.random() * canvas.width; }
        if (p.x < -12) p.x = canvas.width + 12;
        if (p.x > canvas.width + 12) p.x = -12;

        const pulse = 0.6 + 0.4 * Math.sin(t * 1.2 + p.phase);
        const a = p.o * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dk
          ? `rgba(255, 255, 255, ${a})`
          : `rgba(160, 150, 140, ${a * 0.7})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [dk]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[1] pointer-events-none" />;
}

/**
 * Slightly fewer white-gray particles for Explore screen.
 */
export function ExploreParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dk = useStore(s => s.theme === 'dark');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf: number;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const count = 45;
    const dots: { x:number; y:number; r:number; vy:number; o:number; phase:number }[] = [];
    for (let i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.5,
        vy: -(Math.random() * 0.14 + 0.04),
        o: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.003;
      for (const p of dots) {
        p.y += p.vy;
        p.x += Math.sin(t + p.phase) * 0.1;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }

        const pulse = 0.5 + 0.5 * Math.sin(t * 1.5 + p.phase);
        const a = p.o * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dk
          ? `rgba(240, 235, 230, ${a})`
          : `rgba(150, 140, 130, ${a * 0.6})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [dk]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[1] pointer-events-none" />;
}

// Default export kept for compatibility
export default function Particles() { return null; }
