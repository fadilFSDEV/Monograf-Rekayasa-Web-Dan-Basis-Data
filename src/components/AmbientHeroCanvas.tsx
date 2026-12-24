import { type MutableRefObject, useEffect, useRef } from 'react';
import type { UiThemeId } from '../utils/theme';

export interface HeroPointerState {
  x: number;
  y: number;
  active: boolean;
}

interface AmbientHeroCanvasProps {
  theme: UiThemeId;
  isPaused: boolean;
  pointerRef: MutableRefObject<HeroPointerState>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  depth: number;
}

const PARTICLE_COUNT = 60;
const LINK_DISTANCE = 115;

function createParticles(width: number, height: number): Particle[] {
  const list: Particle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const depth = 0.3 + Math.random() * 0.7;
    list.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.26 * depth,
      vy: (0.06 + Math.random() * 0.22) * depth,
      size: 0.8 + Math.random() * 1.3 * depth,
      alpha: 0.18 + Math.random() * 0.47,
      depth,
    });
  }
  return list;
}

export function AmbientHeroCanvas({
  theme,
  isPaused,
  pointerRef,
}: AmbientHeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPausedRef = useRef(isPaused);
  const themeRef = useRef(theme);

  isPausedRef.current = isPaused;
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || 1200;
    let height = canvas.clientHeight || 560;
    let particles = createParticles(width, height);
    let smoothPx = 0.5;
    let smoothPy = 0.5;
    let driftPhase = 0;
    let rafId: number | null = null;

    const resize = () => {
      const nextW = Math.max(1, canvas.clientWidth);
      const nextH = Math.max(1, canvas.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(nextW * dpr);
      canvas.height = Math.round(nextH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (Math.abs(nextW - width) > 20 || Math.abs(nextH - height) > 20) {
        particles = particles.map((p) => ({
          ...p,
          x: (p.x / Math.max(1, width)) * nextW,
          y: (p.y / Math.max(1, height)) * nextH,
        }));
      }
      width = nextW;
      height = nextH;
    };

    const drawFrame = (advance: boolean) => {
      const isLight = themeRef.current === 'ice-light';
      const pointer = pointerRef.current;

      const targetX = pointer.active ? pointer.x : 0.5;
      const targetY = pointer.active ? pointer.y : 0.5;
      smoothPx += (targetX - smoothPx) * (advance ? 0.045 : 1);
      smoothPy += (targetY - smoothPy) * (advance ? 0.045 : 1);

      if (advance) {
        driftPhase += 0.004;
      }

      ctx.clearRect(0, 0, width, height);

      if (isLight) {
        const sky = ctx.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, '#E6EEF8');
        sky.addColorStop(1, '#F4F8FC');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);
      }

      // Subtle monochrome steel-blue atmospheric mist (no purple/pink/neon)
      const ox = (smoothPx - 0.5) * 44;
      const oy = (smoothPy - 0.5) * 28;

      const mistA = ctx.createRadialGradient(
        width * (0.24 + Math.sin(driftPhase) * 0.03) + ox * 0.5,
        height * 0.28 + oy * 0.4,
        10,
        width * 0.24 + ox * 0.5,
        height * 0.28 + oy * 0.4,
        Math.max(width * 0.42, 340)
      );
      if (isLight) {
        mistA.addColorStop(0, 'rgba(2, 132, 199, 0.075)');
        mistA.addColorStop(0.5, 'rgba(186, 230, 253, 0.09)');
        mistA.addColorStop(1, 'rgba(230, 238, 248, 0)');
      } else {
        mistA.addColorStop(0, 'rgba(22, 50, 82, 0.32)');
        mistA.addColorStop(0.5, 'rgba(15, 33, 56, 0.14)');
        mistA.addColorStop(1, 'rgba(12, 18, 30, 0)');
      }
      ctx.fillStyle = mistA;
      ctx.fillRect(0, 0, width, height);

      const mistB = ctx.createRadialGradient(
        width * (0.76 + Math.cos(driftPhase * 0.85) * 0.04) - ox * 0.35,
        height * 0.48 - oy * 0.35,
        10,
        width * 0.76 - ox * 0.35,
        height * 0.48 - oy * 0.35,
        Math.max(width * 0.38, 300)
      );
      if (isLight) {
        mistB.addColorStop(0, 'rgba(148, 163, 184, 0.14)');
        mistB.addColorStop(0.55, 'rgba(224, 242, 254, 0.14)');
        mistB.addColorStop(1, 'rgba(244, 248, 252, 0)');
      } else {
        mistB.addColorStop(0, 'rgba(56, 189, 248, 0.065)');
        mistB.addColorStop(0.55, 'rgba(15, 33, 56, 0.12)');
        mistB.addColorStop(1, 'rgba(7, 11, 18, 0)');
      }
      ctx.fillStyle = mistB;
      ctx.fillRect(0, 0, width, height);

      const pointerAbsX = smoothPx * width;
      const pointerAbsY = smoothPy * height;

      const renderedPositions: Array<{ x: number; y: number; alpha: number }> = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (advance) {
          p.x += p.vx;
          p.y += p.vy;

          // Subtle magnetic drift toward cursor when active
          if (pointer.active) {
            const dx = pointerAbsX - p.x;
            const dy = pointerAbsY - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 900 && distSq < 48000) {
              const pull = 0.00018 * p.depth;
              p.x += dx * pull;
              p.y += dy * pull;
            }
          }

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y > height + 12) {
            p.y = -12;
            p.x = Math.random() * width;
          }
          if (p.y < -12) p.y = height + 12;
        }

        const rx = p.x + (smoothPx - 0.5) * 20 * p.depth;
        const ry = p.y + (smoothPy - 0.5) * 14 * p.depth;
        renderedPositions.push({ x: rx, y: ry, alpha: p.alpha });
      }

      // Faint hairline connecting filaments
      ctx.lineWidth = 0.6;
      const linkDistSq = LINK_DISTANCE * LINK_DISTANCE;
      for (let i = 0; i < renderedPositions.length; i++) {
        const a = renderedPositions[i];
        for (let j = i + 1; j < renderedPositions.length; j++) {
          const b = renderedPositions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const strength = 1 - Math.sqrt(dSq) / LINK_DISTANCE;
            const alpha = strength * (isLight ? 0.08 : 0.09);
            ctx.strokeStyle = isLight
              ? `rgba(51, 108, 158, ${(strength * 0.11).toFixed(3)})`
              : `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Micro data particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pos = renderedPositions[i];
        ctx.fillStyle = isLight
          ? `rgba(59, 118, 166, ${(pos.alpha * 0.56).toFixed(3)})`
          : `rgba(186, 230, 253, ${pos.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (isPausedRef.current) {
        rafId = null;
        return;
      }
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame(false);

    if (!isPausedRef.current) {
      rafId = window.requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(() => {
      resize();
      if (isPausedRef.current) {
        drawFrame(false);
      }
    });
    observer.observe(canvas);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      observer.disconnect();
    };
  }, [isPaused, theme, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
