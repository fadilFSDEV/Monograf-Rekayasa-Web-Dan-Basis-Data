import { type MutableRefObject, useEffect, useRef } from 'react';
import type { HeroPointerState } from './AmbientHeroCanvas';

interface ArcticSnowscapeHeroProps {
  isPaused: boolean;
  pointerRef: MutableRefObject<HeroPointerState>;
}

interface SnowParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  swayPhase: number;
  alpha: number;
  depth: number;
  tier: 'bg' | 'mid' | 'bokeh';
}

interface SnowPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
}

const BG_SNOW_COUNT = 44;
const MID_SNOW_COUNT = 38;
const BOKEH_SNOW_COUNT = 14;

function createSnow(width: number, height: number, tier: SnowParticle['tier']): SnowParticle[] {
  const count =
    tier === 'bg' ? BG_SNOW_COUNT : tier === 'mid' ? MID_SNOW_COUNT : BOKEH_SNOW_COUNT;
  const list: SnowParticle[] = [];

  for (let i = 0; i < count; i++) {
    if (tier === 'bg') {
      list.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.9 + Math.random() * 0.9,
        speedY: 0.24 + Math.random() * 0.22,
        swayAmp: 0.14 + Math.random() * 0.18,
        swaySpeed: 0.006 + Math.random() * 0.005,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: 0.52 + Math.random() * 0.26,
        depth: 0.35 + Math.random() * 0.2,
        tier,
      });
    } else if (tier === 'mid') {
      list.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.6 + Math.random() * 1.2,
        speedY: 0.42 + Math.random() * 0.36,
        swayAmp: 0.28 + Math.random() * 0.34,
        swaySpeed: 0.008 + Math.random() * 0.008,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: 0.78 + Math.random() * 0.18,
        depth: 0.72 + Math.random() * 0.3,
        tier,
      });
    } else {
      list.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 4.2 + Math.random() * 4.4,
        speedY: 0.5 + Math.random() * 0.38,
        swayAmp: 0.36 + Math.random() * 0.4,
        swaySpeed: 0.007 + Math.random() * 0.006,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: 0.46 + Math.random() * 0.34,
        depth: 1.15 + Math.random() * 0.45,
        tier,
      });
    }
  }
  return list;
}

const FAR_PINES: Array<{ x: number; y: number; scale: number; opacity: number }> = [
  { x: 640, y: 406, scale: 0.34, opacity: 0.36 },
  { x: 668, y: 398, scale: 0.42, opacity: 0.40 },
  { x: 702, y: 386, scale: 0.36, opacity: 0.38 },
  { x: 786, y: 356, scale: 0.46, opacity: 0.42 },
  { x: 824, y: 344, scale: 0.56, opacity: 0.46 },
  { x: 868, y: 334, scale: 0.40, opacity: 0.40 },
  { x: 916, y: 326, scale: 0.62, opacity: 0.48 },
  { x: 966, y: 322, scale: 0.46, opacity: 0.44 },
  { x: 1018, y: 318, scale: 0.68, opacity: 0.52 },
  { x: 1076, y: 324, scale: 0.50, opacity: 0.45 },
  { x: 1126, y: 332, scale: 0.58, opacity: 0.46 },
  { x: 1188, y: 346, scale: 0.42, opacity: 0.40 },
  { x: 1280, y: 334, scale: 0.52, opacity: 0.44 },
  { x: 1334, y: 318, scale: 0.66, opacity: 0.50 },
  { x: 1384, y: 308, scale: 0.54, opacity: 0.46 },
];

const MID_PINES: Array<{
  x: number;
  y: number;
  scale: number;
  opacity: number;
  swayFactor: number;
}> = [
  { x: 724, y: 404, scale: 0.62, opacity: 0.66, swayFactor: 0.8 },
  { x: 758, y: 390, scale: 0.86, opacity: 0.78, swayFactor: 1.0 },
  { x: 814, y: 380, scale: 0.58, opacity: 0.64, swayFactor: 0.75 },
  { x: 896, y: 358, scale: 0.96, opacity: 0.84, swayFactor: 1.1 },
  { x: 944, y: 352, scale: 0.66, opacity: 0.72, swayFactor: 0.85 },
  { x: 1142, y: 354, scale: 1.04, opacity: 0.86, swayFactor: 1.15 },
  { x: 1196, y: 364, scale: 0.72, opacity: 0.74, swayFactor: 0.9 },
  { x: 1252, y: 352, scale: 1.18, opacity: 0.9, swayFactor: 1.25 },
  { x: 1318, y: 370, scale: 0.82, opacity: 0.78, swayFactor: 0.95 },
  { x: 1378, y: 382, scale: 1.32, opacity: 0.92, swayFactor: 1.3 },
];

const LEFT_FRAME_PINES: Array<{ x: number; y: number; scale: number; opacity: number }> = [
  { x: 34, y: 444, scale: 0.92, opacity: 0.54 },
  { x: 78, y: 452, scale: 0.62, opacity: 0.42 },
  { x: 118, y: 460, scale: 0.48, opacity: 0.34 },
];

function mapSvgToClient(
  svgX: number,
  svgY: number,
  vbW: number,
  vbH: number,
  containerW: number,
  containerH: number
): { x: number; y: number } {
  const scale = Math.max(containerW / vbW, containerH / vbH);
  const renderedW = vbW * scale;
  const renderedH = vbH * scale;
  const offsetX = (containerW - renderedW) / 2;
  const offsetY = containerH - renderedH;
  return { x: offsetX + svgX * scale, y: offsetY + svgY * scale };
}

export function ArcticSnowscapeHero({
  isPaused,
  pointerRef,
}: ArcticSnowscapeHeroProps) {
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const layer1Ref = useRef<HTMLDivElement | null>(null);
  const layer2Ref = useRef<HTMLDivElement | null>(null);
  const layer3Ref = useRef<HTMLDivElement | null>(null);
  const layer4Ref = useRef<HTMLDivElement | null>(null);
  const carGroupRef = useRef<SVGGElement | null>(null);
  const frontWheelRef = useRef<SVGGElement | null>(null);
  const rearWheelRef = useRef<SVGGElement | null>(null);
  const headlightRef = useRef<SVGGElement | null>(null);
  const midPinesRef = useRef<SVGGElement | null>(null);
  const isPausedRef = useRef(isPaused);

  isPausedRef.current = isPaused;

  useEffect(() => {
    const bgCanvas = bgCanvasRef.current;
    const fgCanvas = fgCanvasRef.current;
    if (!bgCanvas || !fgCanvas) return;
    const bgCtx = bgCanvas.getContext('2d');
    const fgCtx = fgCanvas.getContext('2d');
    if (!bgCtx || !fgCtx) return;

    let width = Math.max(1, fgCanvas.clientWidth);
    let height = Math.max(1, fgCanvas.clientHeight);
    let bgSnow = createSnow(width, height, 'bg');
    let fgSnow = [...createSnow(width, height, 'mid'), ...createSnow(width, height, 'bokeh')];
    const puffs: SnowPuff[] = [];

    let smoothPx = 0.5;
    let smoothPy = 0.5;
    let prevSmoothPx = 0.5;
    let time = 0;
    let wheelAngle = 0;
    let puffCooldown = 0;
    let rafId: number | null = null;

    const resize = () => {
      const nextW = Math.max(1, fgCanvas.clientWidth);
      const nextH = Math.max(1, fgCanvas.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      for (const [c, ctx] of [
        [bgCanvas, bgCtx],
        [fgCanvas, fgCtx],
      ] as const) {
        c.width = Math.round(nextW * dpr);
        c.height = Math.round(nextH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      if (Math.abs(nextW - width) > 20 || Math.abs(nextH - height) > 20) {
        const sx = nextW / Math.max(1, width);
        const sy = nextH / Math.max(1, height);
        bgSnow = bgSnow.map((f) => ({ ...f, x: f.x * sx, y: f.y * sy }));
        fgSnow = fgSnow.map((f) => ({ ...f, x: f.x * sx, y: f.y * sy }));
      }
      width = nextW;
      height = nextH;
    };

    const applyTransforms = (px: number, py: number, t: number) => {
      const dx = (px - 0.5) * 2;
      const dy = (py - 0.5) * 2;

      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(${(-dx * 8).toFixed(2)}px, ${(-dy * 3).toFixed(2)}px, 0)`;
      }
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(${(-dx * 18).toFixed(2)}px, ${(-dy * 6).toFixed(2)}px, 0)`;
      }
      if (layer3Ref.current) {
        layer3Ref.current.style.transform = `translate3d(${(-dx * 28).toFixed(2)}px, ${(-dy * 10).toFixed(2)}px, 0)`;
      }
      if (layer4Ref.current) {
        layer4Ref.current.style.transform = `translate3d(${(-dx * 38).toFixed(2)}px, ${(-dy * 12).toFixed(2)}px, 0)`;
      }

      const cruiseX = Math.sin(t * 0.008) * 11;
      const bounceY = Math.sin(t * 0.17) * 1.3 + Math.sin(t * 0.07) * 0.5;
      const pitch = Math.sin(t * 0.11) * 0.45;

      if (carGroupRef.current) {
        carGroupRef.current.setAttribute(
          'transform',
          `translate(${(1045 + cruiseX).toFixed(2)} ${(392 + bounceY).toFixed(2)}) rotate(${pitch.toFixed(2)})`
        );
      }

      if (frontWheelRef.current) {
        frontWheelRef.current.setAttribute('transform', `rotate(${wheelAngle.toFixed(1)} -56 12)`);
      }
      if (rearWheelRef.current) {
        rearWheelRef.current.setAttribute('transform', `rotate(${wheelAngle.toFixed(1)} 56 12)`);
      }

      if (headlightRef.current) {
        const pulse = 0.92 + Math.sin(t * 0.06) * 0.08;
        headlightRef.current.setAttribute('opacity', pulse.toFixed(3));
      }

      if (midPinesRef.current) {
        const swayDeg = Math.sin(t * 0.016) * 0.65;
        midPinesRef.current.setAttribute(
          'transform',
          `skewX(${swayDeg.toFixed(3)})`
        );
      }
    };

    const drawSnowArray = (
      ctx: CanvasRenderingContext2D,
      arr: SnowParticle[],
      advance: boolean,
      pointerVelX: number
    ) => {
      const steadyWind = -0.18;
      for (let i = 0; i < arr.length; i++) {
        const f = arr[i];
        if (advance) {
          const sway = Math.sin(time * f.swaySpeed + f.swayPhase) * f.swayAmp;
          f.x += steadyWind * f.depth + sway + pointerVelX * f.depth * 0.55;
          f.y += f.speedY;

          if (f.y > height + 18) {
            f.y = -12 - Math.random() * 14;
            f.x = Math.random() * (width + 40) - 20;
          }
          if (f.x > width + 24) f.x = -16;
          if (f.x < -24) f.x = width + 16;
        }

        const rx = f.x + (smoothPx - 0.5) * -18 * f.depth;
        const ry = f.y + (smoothPy - 0.5) * -7 * f.depth;

        if (f.tier === 'bokeh') {
          const grad = ctx.createRadialGradient(rx, ry, 0, rx, ry, f.radius);
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(246, 251, 255, ${(f.alpha * 0.42).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(rx, ry, f.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(rx, ry, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const spawnAndDrawPuffs = (ctx: CanvasRenderingContext2D, advance: boolean) => {
      const dx = (smoothPx - 0.5) * 2;
      const dy = (smoothPy - 0.5) * 2;
      const cruiseX = Math.sin(time * 0.008) * 11;

      if (advance) {
        puffCooldown -= 1;
        if (puffCooldown <= 0 && puffs.length < 22) {
          puffCooldown = 5 + Math.random() * 5;
          const layerOffsetX = -dx * 28;
          const layerOffsetY = -dy * 10;
          const wheelOffset = Math.random() > 0.42 ? 70 : -36;
          const base = mapSvgToClient(
            1045 + cruiseX + wheelOffset,
            416,
            1440,
            660,
            width,
            height
          );
          puffs.push({
            x: base.x + layerOffsetX,
            y: base.y + layerOffsetY + (Math.random() - 0.5) * 4,
            vx: 0.75 + Math.random() * 0.9,
            vy: -0.25 - Math.random() * 0.38,
            radius: 3.5 + Math.random() * 2.5,
            maxRadius: 12 + Math.random() * 11,
            life: 0,
            maxLife: 46 + Math.random() * 26,
          });
        }
      }

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        if (advance) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy -= 0.004;
          p.life += 1;
          const progress = p.life / p.maxLife;
          p.radius = p.radius + (p.maxRadius - p.radius) * 0.045;
          if (p.life >= p.maxLife || progress >= 1) {
            puffs.splice(i, 1);
            continue;
          }
        }
        const t = p.life / p.maxLife;
        const alpha = (1 - t) * (1 - t) * 0.42;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(235, 245, 255, ${(alpha * 0.5).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(235, 245, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawFrame = (advance: boolean) => {
      const pointer = pointerRef.current;
      if (advance) {
        const targetX = pointer.active ? pointer.x : 0.5;
        const targetY = pointer.active ? pointer.y : 0.5;
        prevSmoothPx = smoothPx;
        smoothPx += (targetX - smoothPx) * 0.045;
        smoothPy += (targetY - smoothPy) * 0.045;
        time += 1;
        wheelAngle = (wheelAngle - 2.6) % 360;
      }

      const pointerVelX = advance ? (smoothPx - prevSmoothPx) * 90 : 0;

      applyTransforms(smoothPx, smoothPy, time);

      bgCtx.clearRect(0, 0, width, height);
      drawSnowArray(bgCtx, bgSnow, advance, pointerVelX);

      fgCtx.clearRect(0, 0, width, height);
      spawnAndDrawPuffs(fgCtx, advance);
      drawSnowArray(fgCtx, fgSnow, advance, pointerVelX);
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
    observer.observe(fgCanvas);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      observer.disconnect();
    };
  }, [isPaused, pointerRef]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Layer 0: Alpine Dusk Blue Sky Backdrop */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 46% 36% at 86% 52%, rgba(254, 240, 138, 0.28) 0%, rgba(253, 230, 138, 0.08) 46%, transparent 74%), linear-gradient(180deg, #688FE9 0%, #7C9FF0 34%, #A5BEF5 74%, #B9CEF8 100%)',
        }}
      />

      {/* Background Snowfall Canvas (behind midground hills & pines) */}
      <canvas ref={bgCanvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 1: Far Pillowy Rolling Snow Hills + Misty Distant Pines */}
      <div
        ref={layer1Ref}
        className="absolute -inset-x-[3%] -inset-y-[2%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 660"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="snowDomeFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCE7FA" />
              <stop offset="50%" stopColor="#B8CDF6" />
              <stop offset="100%" stopColor="#94B0EE" />
            </linearGradient>
            <radialGradient id="snowDomeHighlight" cx="46%" cy="22%" r="58%">
              <stop offset="0%" stopColor="#E6EEFC" stopOpacity="0.68" />
              <stop offset="55%" stopColor="#B8CDF6" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#8CA9EC" stopOpacity="0" />
            </radialGradient>
            <g id="far-organic-pine">
              <path
                d="M0 -54 C-4 -45, -8 -39, -12 -34 C-8 -33, -5 -33, -4 -31 C-9 -25, -14 -20, -18 -15 C-13 -14, -9 -14, -7 -12 C-12 -6, -17 -2, -21 2 C-10 3, 10 3, 21 2 C16 -3, 12 -7, 8 -12 C11 -13, 15 -14, 18 -15 C13 -21, 9 -26, 4 -31 C6 -33, 9 -33, 12 -34 C7 -40, 4 -46, 0 -54 Z"
                fill="#7D9BB8"
              />
              <path
                d="M0 -54 C-3 -46, -6 -41, -10 -36 C-5 -36, -1 -37, 2 -39 C-1 -31, -8 -23, -15 -17 C-7 -18, 0 -20, 4 -24 C0 -15, -7 -8, -16 -2 C-6 -3, 4 -6, 10 -12 C6 -16, 4 -21, 2 -27 C5 -29, 7 -31, 9 -34 C5 -41, 2 -47, 0 -54 Z"
                fill="#E8F1FA"
                opacity="0.72"
              />
            </g>
          </defs>

          {/* Back misty rounded snow dome (left/center stays low & calm) */}
          <path
            d="M-50 458 C120 412, 300 448, 490 424 C670 400, 810 318, 1004 316 C1176 314, 1272 368, 1490 296 L1490 660 L-50 660 Z"
            fill="url(#snowDomeFar)"
          />
          <path
            d="M-50 458 C120 412, 300 448, 490 424 C670 400, 810 318, 1004 316 C1176 314, 1272 368, 1490 296 L1490 660 L-50 660 Z"
            fill="url(#snowDomeHighlight)"
          />

          {/* Soft mist-veiled pines resting along far dome */}
          <g>
            {FAR_PINES.map((p, idx) => (
              <use
                key={idx}
                href="#far-organic-pine"
                transform={`translate(${p.x} ${p.y}) scale(${p.scale})`}
                opacity={p.opacity}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Layer 2: Midground Curved Snow Hills & Organic Snow-Laden Pines */}
      <div
        ref={layer2Ref}
        className="absolute -inset-x-[3%] -inset-y-[2%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 660"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="snowHillMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D8E4FA" />
              <stop offset="52%" stopColor="#B9CEF6" />
              <stop offset="100%" stopColor="#94B0EE" />
            </linearGradient>
            <radialGradient id="midWarmRim" cx="84%" cy="54%" r="28%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </radialGradient>
            <g id="organic-snow-pine">
              {/* Trunk */}
              <rect x="-2.4" y="-8" width="4.8" height="10" rx="1" fill="#3B4958" />
              {/* Organic drooping lower boughs */}
              <path
                d="M-2 -34 C-9 -24, -18 -14, -27 -6 C-21 -5, -16 -6, -12 -9 C-18 -2, -23 2, -28 5 C-14 6, 14 6, 28 5 C22 1, 18 -3, 13 -8 C17 -6, 22 -5, 27 -6 C18 -15, 10 -25, 2 -34 Z"
                fill="#2B4257"
              />
              {/* Mid bough cluster */}
              <path
                d="M0 -56 C-7 -44, -14 -34, -22 -25 C-16 -24, -11 -25, -8 -27 C-13 -20, -18 -16, -23 -13 C-10 -12, 10 -12, 23 -13 C17 -17, 13 -21, 9 -26 C12 -24, 17 -24, 22 -25 C14 -34, 7 -45, 0 -56 Z"
                fill="#324B62"
              />
              {/* Crown bough */}
              <path
                d="M0 -76 C-5 -64, -10 -55, -16 -46 C-10 -45, -6 -46, -4 -47 C-8 -41, -12 -37, -15 -34 C-6 -33, 6 -33, 15 -34 C11 -38, 8 -42, 4 -47 C7 -46, 11 -45, 16 -46 C10 -55, 5 -65, 0 -76 Z"
                fill="#3B556E"
              />
              {/* Plump curved snow pillows resting on branches */}
              <path
                d="M0 -76 C-4 -66, -8 -58, -13 -50 C-7 -50, -3 -52, 0 -55 C3 -52, 7 -50, 12 -51 C8 -58, 4 -66, 0 -76 Z"
                fill="#F7FBFF"
              />
              <path
                d="M-18 -27 C-11 -29, -5 -33, -1 -38 C3 -33, 10 -29, 17 -27 C11 -23, 5 -21, 0 -22 C-5 -21, -12 -23, -18 -27 Z"
                fill="#F4F9FE"
              />
              <path
                d="M-18 -27 C-12 -24, -6 -22, 0 -23 C6 -22, 12 -24, 17 -27 C13 -22, 7 -19, 0 -19 C-7 -19, -13 -22, -18 -27 Z"
                fill="#C7DBF0"
                opacity="0.72"
              />
              <path
                d="M-23 -8 C-14 -11, -7 -16, 0 -21 C7 -16, 14 -11, 22 -8 C15 -4, 7 -3, 0 -4 C-7 -3, -15 -4, -23 -8 Z"
                fill="#F7FBFF"
              />
              <path
                d="M-23 -8 C-15 -5, -7 -3, 0 -4 C7 -3, 15 -5, 22 -8 C16 -3, 8 -1, 0 -1 C-8 -1, -16 -3, -23 -8 Z"
                fill="#C7DBF0"
                opacity="0.68"
              />
            </g>
          </defs>

          {/* Warm golden glow peeking softly between right pines */}
          <ellipse cx="1210" cy="368" rx="220" ry="110" fill="url(#midWarmRim)" />

          {/* Smooth curved snow hill backdrop */}
          <path
            d="M-50 452 C140 422, 320 472, 540 446 C760 420, 880 356, 1068 352 C1228 348, 1344 388, 1490 348 L1490 660 L-50 660 Z"
            fill="url(#snowHillMid)"
          />
          {/* Curved hollow shadow */}
          <path
            d="M520 468 C710 432, 850 392, 1068 388 C1232 384, 1352 426, 1490 394 L1490 660 L520 660 Z"
            fill="#8CA9EC"
            opacity="0.36"
          />

          {/* Organic clustered pines (gentle breeze sway) */}
          <g ref={midPinesRef}>
            {MID_PINES.map((p, idx) => (
              <use
                key={`mp-${idx}`}
                href="#organic-snow-pine"
                transform={`translate(${p.x} ${p.y}) scale(${p.scale})`}
                opacity={p.opacity}
              />
            ))}
          </g>

          {/* Soft left-edge framing pines */}
          <g>
            {LEFT_FRAME_PINES.map((p, idx) => (
              <use
                key={`lp-${idx}`}
                href="#organic-snow-pine"
                transform={`translate(${p.x} ${p.y}) scale(${p.scale})`}
                opacity={p.opacity}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Layer 3: Curved Snow Road & Animated Vintage Red Classic Car */}
      <div
        ref={layer3Ref}
        className="absolute -inset-x-[3%] -inset-y-[2%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 660"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="snowRoadGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CEDBF8" />
              <stop offset="48%" stopColor="#ACC3F2" />
              <stop offset="100%" stopColor="#8CA9EC" />
            </linearGradient>
            <linearGradient id="carBodyRed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="48%" stopColor="#D92D20" />
              <stop offset="100%" stopColor="#9F1239" />
            </linearGradient>
            <linearGradient id="carGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#263B52" />
              <stop offset="55%" stopColor="#142232" />
              <stop offset="100%" stopColor="#0E1722" />
            </linearGradient>
            <linearGradient id="headlightCone" x1="1" y1="0.45" x2="0" y2="0.55">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.68" />
              <stop offset="28%" stopColor="#FEF9C3" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="headlightSnowPool" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.54" />
              <stop offset="55%" stopColor="#FDE68A" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="taillightBloom" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.58" />
              <stop offset="48%" stopColor="#FB7185" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="carGroundShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6D8FB2" stopOpacity="0.44" />
              <stop offset="70%" stopColor="#8FB0D0" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#8FB0D0" stopOpacity="0" />
            </radialGradient>
            <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id="tinyGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
          </defs>

          {/* Curved snowy road bank (lifted cleanly above control bar) */}
          <path
            d="M-50 442 C220 462, 490 426, 780 416 C1030 408, 1260 400, 1490 420 L1490 660 L-50 660 Z"
            fill="url(#snowRoadGrad)"
          />
          {/* Subtle sculpted tire track contours */}
          <path
            d="M420 434 C700 422, 980 416, 1340 424"
            fill="none"
            stroke="#8CA9EC"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.42"
          />
          <path
            d="M540 443 C790 432, 1040 428, 1420 436"
            fill="none"
            stroke="#9EB7EE"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.40"
          />

          {/* Animated Classic Rounded Red Car (facing left, above control bar) */}
          <g ref={carGroupRef} transform="translate(1045 392)">
            {/* Ground snow contact shadow */}
            <ellipse cx="4" cy="30" rx="108" ry="12" fill="url(#carGroundShadow)" />

            {/* Headlight warm cone & snow reflection */}
            <g ref={headlightRef} opacity="0.96">
              <ellipse cx="-210" cy="24" rx="120" ry="18" fill="url(#headlightSnowPool)" />
              <path
                d="M-94 -2 L-342 -42 L-332 42 L-92 10 Z"
                fill="url(#headlightCone)"
                filter="url(#softGlow)"
              />
              <circle cx="-94" cy="3" r="10" fill="#FEF08A" filter="url(#tinyGlow)" />
            </g>

            {/* Taillight warm crimson glow */}
            <ellipse cx="112" cy="18" rx="46" ry="16" fill="url(#taillightBloom)" />
            <circle cx="94" cy="3" r="7" fill="#F43F5E" opacity="0.72" filter="url(#tinyGlow)" />

            {/* Outer wheel arch recesses */}
            <ellipse cx="-56" cy="16" rx="26" ry="22" fill="#4C0519" />
            <ellipse cx="56" cy="16" rx="26" ry="22" fill="#4C0519" />

            {/* Vintage rounded beetle-inspired body */}
            <path
              d="M-98 14 C-98 -6, -82 -14, -56 -16 C-44 -40, -24 -54, 10 -54 C46 -54, 70 -38, 80 -12 C94 -8, 100 2, 100 16 C98 20, 92 22, 84 22 L-86 22 C-94 22, -98 19, -98 14 Z"
              fill="url(#carBodyRed)"
            />

            {/* Lower rocker panel shadow */}
            <path
              d="M-86 22 L84 22 C88 22, 92 20, 95 16 L-94 16 C-92 20, -89 22, -86 22 Z"
              fill="#7F1D1D"
              opacity="0.7"
            />

            {/* Specular red roof & hood highlights */}
            <path
              d="M-40 -26 C-28 -44, -8 -50, 14 -50 C34 -50, 50 -43, 62 -30"
              fill="none"
              stroke="#FCA5A5"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.58"
            />
            <path
              d="M-88 -2 C-76 -10, -64 -13, -52 -13"
              fill="none"
              stroke="#FECACA"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Side chrome trim line */}
            <path
              d="M-34 2 L34 2"
              stroke="#E2E8F0"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.82"
            />

            {/* Front & rear chrome bumpers */}
            <rect x="-106" y="13" width="16" height="6" rx="3" fill="#E2E8F0" />
            <rect x="-106" y="16" width="16" height="2.5" rx="1.2" fill="#94A3B8" />
            <rect x="90" y="13" width="16" height="6" rx="3" fill="#E2E8F0" />
            <rect x="90" y="16" width="16" height="2.5" rx="1.2" fill="#94A3B8" />

            {/* Dual curved cabin windows */}
            <path
              d="M-44 -18 C-34 -36, -18 -44, 2 -44 L2 -18 Z"
              fill="url(#carGlass)"
            />
            <path
              d="M9 -44 C30 -44, 48 -35, 58 -18 L9 -18 Z"
              fill="url(#carGlass)"
            />
            {/* Window sky sheen */}
            <path
              d="M-34 -21 L-18 -40 L-10 -40 L-26 -21 Z"
              fill="#CBD5E1"
              opacity="0.22"
            />
            <path
              d="M16 -21 L30 -40 L38 -40 L24 -21 Z"
              fill="#CBD5E1"
              opacity="0.18"
            />
            {/* Chrome window pillar & frame */}
            <path
              d="M-44 -18 C-34 -36, -18 -44, 2 -44 L2 -18 Z M9 -44 C30 -44, 48 -35, 58 -18 L9 -18 Z"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="1.2"
              opacity="0.58"
            />

            {/* Door seam & handle */}
            <path
              d="M-26 -16 L-26 14 M22 -16 L22 14"
              stroke="#881337"
              strokeWidth="1.1"
              opacity="0.7"
            />
            <rect x="10" y="-6" width="8" height="2.2" rx="1.1" fill="#F1F5F9" opacity="0.9" />

            {/* Warm headlight lens & crimson taillight lens */}
            <ellipse cx="-95" cy="3" rx="4.5" ry="5.5" fill="#FEF9C3" />
            <ellipse cx="95" cy="3" rx="3.4" ry="4.5" fill="#FB7185" />

            {/* Soft snow caps resting on roof, hood & rear fender */}
            <path
              d="M-36 -44 C-22 -55, -2 -58, 20 -57 C36 -56, 52 -51, 60 -42 C46 -46, 26 -48, 8 -48 C-10 -48, -24 -46, -36 -44 Z"
              fill="#F8FBFF"
            />
            <path
              d="M-86 -10 C-74 -17, -60 -19, -46 -17 C-58 -13, -72 -11, -86 -10 Z"
              fill="#F4F9FE"
              opacity="0.94"
            />
            <path
              d="M68 -24 C78 -19, 86 -14, 92 -6 C82 -10, 74 -16, 68 -24 Z"
              fill="#F4F9FE"
              opacity="0.9"
            />

            {/* Front Wheel (spins counter-clockwise) */}
            <g ref={frontWheelRef} transform="rotate(0 -56 12)">
              <circle cx="-56" cy="12" r="18" fill="#1E293B" />
              <circle cx="-56" cy="12" r="12" fill="#E2E8F0" />
              <circle cx="-56" cy="12" r="8.5" fill="#94A3B8" />
              <line x1="-56" y1="2" x2="-56" y2="22" stroke="#F8FAFC" strokeWidth="1.8" />
              <line x1="-66" y1="12" x2="-46" y2="12" stroke="#F8FAFC" strokeWidth="1.8" />
              <line x1="-63" y1="5" x2="-49" y2="19" stroke="#CBD5E1" strokeWidth="1.4" />
              <line x1="-49" y1="5" x2="-63" y2="19" stroke="#CBD5E1" strokeWidth="1.4" />
              <circle cx="-56" cy="12" r="3.6" fill="#475569" />
            </g>

            {/* Rear Wheel (spins counter-clockwise) */}
            <g ref={rearWheelRef} transform="rotate(0 56 12)">
              <circle cx="56" cy="12" r="18" fill="#1E293B" />
              <circle cx="56" cy="12" r="12" fill="#E2E8F0" />
              <circle cx="56" cy="12" r="8.5" fill="#94A3B8" />
              <line x1="56" y1="2" x2="56" y2="22" stroke="#F8FAFC" strokeWidth="1.8" />
              <line x1="46" y1="12" x2="66" y2="12" stroke="#F8FAFC" strokeWidth="1.8" />
              <line x1="49" y1="5" x2="63" y2="19" stroke="#CBD5E1" strokeWidth="1.4" />
              <line x1="63" y1="5" x2="49" y2="19" stroke="#CBD5E1" strokeWidth="1.4" />
              <circle cx="56" cy="12" r="3.6" fill="#475569" />
            </g>

            {/* Snow powder skimming lower tire edges */}
            <path
              d="M-76 28 C-66 22, -46 22, -34 28 C-26 24, 34 24, 40 28 C52 22, 70 22, 82 28 Z"
              fill="#F6FAFE"
              opacity="0.88"
            />
          </g>
        </svg>
      </div>

      {/* Layer 4: Foreground Soft Snow Drift Bank (fades smoothly to #8CA9EC) */}
      <div
        ref={layer4Ref}
        className="absolute -inset-x-[3%] -inset-y-[2%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 660"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="snowForeBank" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CEDBF8" />
              <stop offset="46%" stopColor="#A8C0F2" />
              <stop offset="100%" stopColor="#8CA9EC" />
            </linearGradient>
          </defs>
          <path
            d="M-50 480 C240 452, 520 498, 860 472 C1120 450, 1300 472, 1490 458 L1490 660 L-50 660 Z"
            fill="#9BB5F0"
            opacity="0.54"
          />
          <path
            d="M-50 494 C280 464, 580 510, 920 482 C1160 462, 1330 484, 1490 470 L1490 660 L-50 660 Z"
            fill="url(#snowForeBank)"
          />
        </svg>
      </div>

      {/* Soft Left Atmospheric Frost Scrim (keeps left text 100% razor-sharp) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(95deg, rgba(140, 169, 236, 0.56) 0%, rgba(165, 190, 245, 0.28) 44%, transparent 68%)',
        }}
      />

      {/* Foreground Snowfall + Tire Snow Spray Canvas */}
      <canvas ref={fgCanvasRef} className="absolute inset-0 h-full w-full" />

      {/* Seamless Bottom Transition into #8CA9EC Dusk Canvas */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          backgroundImage:
            'linear-gradient(to top, #8CA9EC 0%, rgba(140, 169, 236, 0.90) 36%, rgba(140, 169, 236, 0) 100%)',
        }}
      />
    </div>
  );
}
