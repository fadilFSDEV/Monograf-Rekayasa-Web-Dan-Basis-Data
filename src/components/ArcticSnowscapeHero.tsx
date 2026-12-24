import { type MutableRefObject, useEffect, useRef } from 'react';
import type { HeroPointerState } from './AmbientHeroCanvas';

interface ArcticSnowscapeHeroProps {
  isPaused: boolean;
  pointerRef: MutableRefObject<HeroPointerState>;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  swayPhase: number;
  alpha: number;
  depth: number;
  isBokeh: boolean;
}

const FAR_COUNT = 45;
const MID_COUNT = 35;
const BOKEH_COUNT = 12;

function createSnowflakes(width: number, height: number): Snowflake[] {
  const flakes: Snowflake[] = [];

  for (let i = 0; i < FAR_COUNT; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 0.8,
      speedY: 0.24 + Math.random() * 0.22,
      swayAmp: 0.12 + Math.random() * 0.18,
      swaySpeed: 0.006 + Math.random() * 0.006,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.72 + Math.random() * 0.18,
      depth: 0.35 + Math.random() * 0.25,
      isBokeh: false,
    });
  }

  for (let i = 0; i < MID_COUNT; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.8 + Math.random() * 1.1,
      speedY: 0.42 + Math.random() * 0.36,
      swayAmp: 0.28 + Math.random() * 0.35,
      swaySpeed: 0.009 + Math.random() * 0.008,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.82 + Math.random() * 0.14,
      depth: 0.7 + Math.random() * 0.35,
      isBokeh: false,
    });
  }

  for (let i = 0; i < BOKEH_COUNT; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 4.5 + Math.random() * 3.5,
      speedY: 0.52 + Math.random() * 0.38,
      swayAmp: 0.35 + Math.random() * 0.42,
      swaySpeed: 0.007 + Math.random() * 0.006,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.52 + Math.random() * 0.32,
      depth: 1.15 + Math.random() * 0.45,
      isBokeh: true,
    });
  }

  return flakes;
}

const RIGHT_PINES: Array<{ x: number; y: number; scale: number; opacity: number }> = [
  { x: 956, y: 492, scale: 0.44, opacity: 0.38 },
  { x: 974, y: 486, scale: 0.56, opacity: 0.44 },
  { x: 996, y: 481, scale: 0.48, opacity: 0.40 },
  { x: 1022, y: 472, scale: 0.64, opacity: 0.46 },
  { x: 1044, y: 468, scale: 0.52, opacity: 0.42 },
  { x: 1088, y: 454, scale: 0.72, opacity: 0.50 },
  { x: 1112, y: 450, scale: 0.56, opacity: 0.44 },
  { x: 1138, y: 446, scale: 0.80, opacity: 0.55 },
  { x: 1166, y: 448, scale: 0.62, opacity: 0.48 },
  { x: 1196, y: 443, scale: 0.88, opacity: 0.58 },
  { x: 1226, y: 446, scale: 0.70, opacity: 0.52 },
  { x: 1254, y: 438, scale: 0.94, opacity: 0.60 },
  { x: 1286, y: 440, scale: 0.76, opacity: 0.54 },
  { x: 1318, y: 434, scale: 1.0, opacity: 0.62 },
  { x: 1352, y: 438, scale: 0.74, opacity: 0.52 },
  { x: 1384, y: 433, scale: 0.86, opacity: 0.56 },
];

const LEFT_PINES: Array<{ x: number; y: number; scale: number; opacity: number }> = [
  { x: 42, y: 480, scale: 0.76, opacity: 0.46 },
  { x: 68, y: 485, scale: 0.58, opacity: 0.40 },
  { x: 94, y: 492, scale: 0.82, opacity: 0.48 },
  { x: 122, y: 500, scale: 0.54, opacity: 0.38 },
  { x: 146, y: 504, scale: 0.68, opacity: 0.42 },
  { x: 176, y: 511, scale: 0.48, opacity: 0.36 },
];

export function ArcticSnowscapeHero({
  isPaused,
  pointerRef,
}: ArcticSnowscapeHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const layer1Ref = useRef<HTMLDivElement | null>(null);
  const layer2Ref = useRef<HTMLDivElement | null>(null);
  const layer3Ref = useRef<HTMLDivElement | null>(null);
  const isPausedRef = useRef(isPaused);

  isPausedRef.current = isPaused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = Math.max(1, canvas.clientWidth);
    let height = Math.max(1, canvas.clientHeight);
    let flakes = createSnowflakes(width, height);
    let smoothPx = 0.5;
    let smoothPy = 0.5;
    let prevSmoothPx = 0.5;
    let time = 0;
    let rafId: number | null = null;

    const resize = () => {
      const nextW = Math.max(1, canvas.clientWidth);
      const nextH = Math.max(1, canvas.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(nextW * dpr);
      canvas.height = Math.round(nextH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (Math.abs(nextW - width) > 20 || Math.abs(nextH - height) > 20) {
        flakes = flakes.map((f) => ({
          ...f,
          x: (f.x / Math.max(1, width)) * nextW,
          y: (f.y / Math.max(1, height)) * nextH,
        }));
      }
      width = nextW;
      height = nextH;
    };

    const applyParallax = (px: number, py: number) => {
      const dx = (px - 0.5) * 2;
      const dy = (py - 0.5) * 2;

      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(${(-dx * 10).toFixed(2)}px, ${(-dy * 4).toFixed(2)}px, 0)`;
      }
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(${(-dx * 22).toFixed(2)}px, ${(-dy * 8).toFixed(2)}px, 0)`;
      }
      if (layer3Ref.current) {
        layer3Ref.current.style.transform = `translate3d(${(-dx * 36).toFixed(2)}px, ${(-dy * 12).toFixed(2)}px, 0)`;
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
        applyParallax(smoothPx, smoothPy);
      }

      const pointerVelX = advance ? (smoothPx - prevSmoothPx) * 90 : 0;
      const steadyWind = 0.14;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (advance) {
          const sway = Math.sin(time * f.swaySpeed + f.swayPhase) * f.swayAmp;
          const cursorBreeze = pointerVelX * f.depth * 0.65;
          f.x += steadyWind * f.depth + sway + cursorBreeze;
          f.y += f.speedY;

          if (f.y > height + 16) {
            f.y = -12 - Math.random() * 16;
            f.x = Math.random() * (width + 40) - 20;
          }
          if (f.x > width + 20) f.x = -16;
          if (f.x < -20) f.x = width + 16;
        }

        const drawX = f.x + (smoothPx - 0.5) * -14 * f.depth;
        const drawY = f.y + (smoothPy - 0.5) * -6 * f.depth;

        if (f.isBokeh) {
          const grad = ctx.createRadialGradient(
            drawX,
            drawY,
            0,
            drawX,
            drawY,
            f.radius
          );
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(248, 252, 255, ${(f.alpha * 0.45).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, drawY, f.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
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
    applyParallax(smoothPx, smoothPy);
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
  }, [isPaused, pointerRef]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Layer 0: Daylight Alpine Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 54% at 78% 12%, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0) 68%), linear-gradient(180deg, #BFD6EE 0%, #C9DEF4 24%, #DFECF8 58%, #EFF5FB 100%)',
        }}
      />

      {/* Layer 1: Far Majestic Alpine Peaks */}
      <div
        ref={layer1Ref}
        className="absolute -inset-x-[3%] -inset-y-[2%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 640"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="alpineFarLight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F9FD" stopOpacity="0.96" />
              <stop offset="48%" stopColor="#E6F0FA" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#D8E7F6" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="alpineFarShadow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C3D7EC" stopOpacity="0.92" />
              <stop offset="60%" stopColor="#B4CBE3" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#CFE0F2" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="alpineFarMist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E4EEF8" stopOpacity="0" />
              <stop offset="100%" stopColor="#E8F1FA" stopOpacity="0.86" />
            </linearGradient>
          </defs>

          {/* Distant haze ridge */}
          <path
            d="M0 448 L96 392 L188 418 L292 374 L410 426 L548 410 L692 436 L824 398 L948 338 L1046 372 L1176 266 L1288 320 L1378 242 L1440 278 L1440 640 L0 640 Z"
            fill="#CEE0F2"
            opacity="0.58"
          />

          {/* Far-left alpine shoulder */}
          <path
            d="M-20 436 L88 308 L156 356 L224 294 L348 418 L432 454 L-20 480 Z"
            fill="url(#alpineFarLight)"
          />
          <path
            d="M88 308 L106 346 L82 376 L112 414 L64 466 L156 356 Z"
            fill="url(#alpineFarShadow)"
            opacity="0.72"
          />
          <path
            d="M224 294 L250 338 L228 378 L278 424 L348 418 Z"
            fill="url(#alpineFarShadow)"
          />

          {/* Subtle center-horizon distant peaks (kept low behind headline) */}
          <path
            d="M360 444 L486 382 L592 426 L690 388 L792 432 L898 372 L960 420 L960 560 L360 560 Z"
            fill="url(#alpineFarLight)"
            opacity="0.78"
          />
          <path
            d="M486 382 L512 414 L592 426 Z"
            fill="url(#alpineFarShadow)"
            opacity="0.58"
          />
          <path
            d="M690 388 L718 416 L792 432 Z"
            fill="url(#alpineFarShadow)"
            opacity="0.54"
          />

          {/* Right-side majestic alpine massif */}
          <path
            d="M748 456 L892 314 L968 358 L1098 178 L1194 268 L1284 152 L1392 252 L1470 218 L1470 640 L748 640 Z"
            fill="url(#alpineFarLight)"
          />
          {/* Sculpted shadow faces */}
          <path
            d="M892 314 L914 356 L886 408 L938 454 L968 358 Z"
            fill="url(#alpineFarShadow)"
            opacity="0.72"
          />
          <path
            d="M1098 178 L1130 242 L1092 298 L1144 352 L1116 426 L1218 462 L1194 268 Z"
            fill="url(#alpineFarShadow)"
          />
          <path
            d="M1284 152 L1316 218 L1278 272 L1338 336 L1308 424 L1412 448 L1392 252 Z"
            fill="url(#alpineFarShadow)"
          />
          {/* Crisp sunlit crest lines */}
          <path
            d="M1098 178 L1018 294 L968 358 M1284 152 L1220 244 L1194 268"
            fill="none"
            stroke="#F8FCFF"
            strokeWidth="1.5"
            strokeOpacity="0.82"
          />

          {/* Atmospheric valley mist */}
          <rect x="0" y="340" width="1440" height="220" fill="url(#alpineFarMist)" />
        </svg>
      </div>

      {/* Layer 2: Midground Rolling Snow Hills + Frosted Conifer Treeline */}
      <div
        ref={layer2Ref}
        className="absolute -inset-x-[3%] -inset-y-[2%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 640"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="alpineMidHill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F2F7FC" />
              <stop offset="55%" stopColor="#E1ECF8" />
              <stop offset="100%" stopColor="#D6E5F5" />
            </linearGradient>
            <linearGradient id="alpineMidShadow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#CFE0F1" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#DCE8F5" stopOpacity="0.2" />
            </linearGradient>
            <g id="alpine-pine">
              <path
                d="M0 -42 L-8 -28 L-4 -28 L-12 -14 L-6 -14 L-15 0 L15 0 L6 -14 L12 -14 L4 -28 L8 -28 Z"
                fill="#A8C0D9"
              />
              <path
                d="M0 -42 L-6 -31 L-1 -31 L-8 -20 L-2 -20 L-10 -8 L2 -8 L-1 -20 L3 -20 L1 -31 Z"
                fill="#F5F9FE"
                opacity="0.72"
              />
            </g>
          </defs>

          {/* Back rolling ridge */}
          <path
            d="M-40 468 Q 220 432 480 482 T 980 466 Q 1220 430 1480 448 L1480 640 L-40 640 Z"
            fill="url(#alpineMidHill)"
          />
          <path
            d="M520 486 Q 760 460 1000 478 Q 1220 456 1480 466 L1480 640 L520 640 Z"
            fill="url(#alpineMidShadow)"
          />

          {/* Soft atmospheric frosted pines */}
          <g>
            {RIGHT_PINES.map((p, idx) => (
              <use
                key={`r-${idx}`}
                href="#alpine-pine"
                transform={`translate(${p.x} ${p.y}) scale(${p.scale})`}
                opacity={p.opacity}
              />
            ))}
            {LEFT_PINES.map((p, idx) => (
              <use
                key={`l-${idx}`}
                href="#alpine-pine"
                transform={`translate(${p.x} ${p.y}) scale(${p.scale})`}
                opacity={p.opacity}
              />
            ))}
          </g>

          {/* Secondary soft snow curve overlapping tree bases */}
          <path
            d="M-40 502 Q 260 546 610 510 T 1260 466 Q 1380 452 1480 462 L1480 640 L-40 640 Z"
            fill="#E7F0F9"
            opacity="0.92"
          />
        </svg>
      </div>

      {/* Layer 3: Foreground Sweeping Snow Drifts */}
      <div
        ref={layer3Ref}
        className="absolute -inset-x-[3%] -inset-y-[2%] will-change-transform"
      >
        <svg
          viewBox="0 0 1440 640"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="alpineForeSnow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8FBFF" />
              <stop offset="68%" stopColor="#F1F6FC" />
              <stop offset="100%" stopColor="#EEF4FA" />
            </linearGradient>
          </defs>

          {/* Gentle wind-carved snow shadow contour */}
          <path
            d="M-40 538 Q 240 506 540 554 T 1180 518 Q 1340 498 1480 520 L1480 640 L-40 640 Z"
            fill="#DCE8F5"
            opacity="0.68"
          />
          {/* Main foreground soft snow bank */}
          <path
            d="M-40 552 Q 310 518 680 562 T 1480 530 L1480 640 L-40 640 Z"
            fill="url(#alpineForeSnow)"
          />
        </svg>
      </div>

      {/* Subtle Frost Readability Scrim (behind text) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(100deg, rgba(223, 236, 248, 0.46) 0%, rgba(235, 243, 251, 0.22) 52%, transparent 82%)',
        }}
      />

      {/* Interactive Real Snowfall Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />

      {/* Seamless Bottom Blend into #EEF4FA Metrics & Content */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          backgroundImage:
            'linear-gradient(to top, #EEF4FA 0%, rgba(238, 244, 250, 0.80) 32%, rgba(238, 244, 250, 0) 100%)',
        }}
      />
    </div>
  );
}
