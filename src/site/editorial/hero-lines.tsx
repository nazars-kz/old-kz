'use client';

import { useEffect, useRef } from 'react';

import type { HeroLines as HeroLinesKind } from '@/content/editorial';

/** Number of lines and the index of the orange one in the middle. */
const LINES = 11;
const MIDDLE = 5;
/** Horizontal step of the drawn curves (px). */
const STEP = 4;
/** The canvas never draws at more than this pixel ratio. */
const MAX_DPR = 2;
/** The pointer counts as near while it is this close to the band (px). */
const POINTER_SLACK = 40;
/** Time used for the still frame when motion is reduced (s): every line fully drawn. */
const STILL_TIME = 99;

interface Field {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Smoothed pointer position inside the band and how strongly it pulls (0–1). */
  px: number;
  py: number;
  pull: number;
  accent: string;
  ink: string;
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const cubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const smoothstep = (a: number, b: number, x: number) => {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};

/** One heartbeat around x = 0 (x in beats). */
function ecg(x: number): number {
  return (
    0.12 * Math.exp(-Math.pow(x + 2.2, 2) / 0.18) -
    0.25 * Math.exp(-Math.pow(x + 0.35, 2) / 0.012) +
    1.0 * Math.exp((-x * x) / 0.014) -
    0.38 * Math.exp(-Math.pow(x - 0.36, 2) / 0.012) +
    0.24 * Math.exp(-Math.pow(x - 2.0, 2) / 0.35)
  );
}

/** How far the pointer lifts a line at (x, y0). */
function lift(field: Field, x: number, y0: number, strength: number): number {
  if (field.pull <= 0.01) return 0;
  const dx = x - field.px;
  const dy = y0 - field.py;
  return strength * field.pull * Math.exp(-((dx * dx) / 26000 + (dy * dy) / 3000));
}

type Shape = (
  field: Field,
  t: number,
  line: { i: number; y0: number; gap: number; top: number; bottom: number },
) => (x: number) => number;

/** The orange line rises like a growth curve; the grey ones drift as noisy series. */
const growth: Shape = (field, t, { i, y0, gap, top }) => {
  const isAccent = i === MIDDLE;
  return (x) => {
    const s = x / field.width;
    const trend = isAccent
      ? -smoothstep(0.08, 0.95, s) * (y0 - top + gap * 0.6)
      : -(s - 0.5) * gap * (0.4 + ((i * 3) % 5) * 0.12) * (i < MIDDLE ? -1 : 1);
    const noise =
      Math.sin(s * 38 + i * 1.7 + t * 0.6) * gap * 0.12 +
      Math.sin(s * 11 + i + t * 0.35) * gap * 0.22;
    return y0 + trend + noise * (isAccent ? 0.7 : 1) - lift(field, x, y0, 12);
  };
};

/** A heartbeat runs along the orange line and ripples through the grey ones. */
const pulse: Shape = (field, t, { i, y0 }) => {
  const isAccent = i === MIDDLE;
  const distance = Math.abs(i - MIDDLE);
  const period = 3.4;
  const run = 2.6;
  const phase = (((t - 1.6) % period) + period) % period;
  const beatX = t < 1.6 ? -9999 : -200 + (field.width + 400) * (phase / run);
  const beatWidth = Math.max(26, field.width * 0.022);
  const amplitude = field.height * 0.3;
  return (x) => {
    const wave = Math.sin(x * 0.0055 + t * 0.45 + i * 0.9) * (3 + distance * 0.6);
    const u = (x - beatX) / beatWidth;
    const beat = Math.abs(u) < 5 ? ecg(u) : 0;
    const rise = isAccent ? amplitude * beat : amplitude * beat * 0.16 * Math.exp(-distance * 0.45);
    return y0 + wave - rise - lift(field, x, y0, isAccent ? 14 * 1.4 : 14);
  };
};

/** Tangled on the left, combed into order on the right. */
const tangle: Shape = (field, t, { i, y0, gap, top, bottom }) => {
  const distance = Math.abs(i - MIDDLE);
  const center = (top + bottom) / 2;
  const k1 = 1.4 + ((i * 5) % 7) * 0.35;
  const ph = i * 2.1;
  return (x) => {
    const s = x / field.width;
    const mess = Math.pow(1 - smoothstep(0.18, 0.62, s), 1.4);
    const knot =
      Math.sin(s * Math.PI * 2 * k1 + ph + t * (0.35 + (i % 3) * 0.1)) *
        (gap * 2.4 + distance * 4) +
      Math.sin(s * Math.PI * 5.3 + ph * 1.7 - t * 0.5) * gap * 0.9;
    return (
      y0 +
      (center - y0) * 0.55 * mess +
      knot * mess +
      Math.sin(x * 0.006 + t * 0.4 + i) * 2 -
      lift(field, x, y0, 12)
    );
  };
};

/** Top and bottom of the bundle as shares of the band height, per kind. */
const LAYOUT: Record<HeroLinesKind, { shape: Shape; top: number; bottom: number }> = {
  growth: { shape: growth, top: 0.2, bottom: 0.94 },
  pulse: { shape: pulse, top: 0.26, bottom: 0.92 },
  tangle: { shape: tangle, top: 0.24, bottom: 0.9 },
};

function draw(field: Field, kind: HeroLinesKind, t: number) {
  const { ctx, width, height } = field;
  const { shape, top: topShare, bottom: bottomShare } = LAYOUT[kind];
  ctx.clearRect(0, 0, width, height);
  const top = height * topShare;
  const bottom = height * bottomShare;
  const gap = (bottom - top) / (LINES - 1);
  const intro = cubic((t - 0.6) / 1.8);
  for (let i = 0; i < LINES; i++) {
    const distance = Math.abs(i - MIDDLE);
    const reach = width * clamp01(intro * 1.25 - distance * 0.03);
    if (reach <= 0) continue;
    const y = shape(field, t, { i, y0: top + gap * i, gap, top, bottom });
    ctx.beginPath();
    for (let x = 0; x <= reach; x += STEP) {
      if (x === 0) ctx.moveTo(x, y(x));
      else ctx.lineTo(x, y(x));
    }
    const isAccent = i === MIDDLE;
    ctx.lineWidth = isAccent ? 1.6 : 1.1;
    ctx.strokeStyle = isAccent ? field.accent : field.ink;
    ctx.globalAlpha = isAccent ? 1 : 0.3 - distance * 0.02;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/**
 * The animated lines along the bottom of the top block: they draw in from the left, keep moving
 * while the band is on screen and lift a little around the pointer. Colors come from the page
 * stylesheet (`--ed-orange`, `--ed-ink`). With reduced motion one still frame is drawn.
 */
export function HeroLines({ kind }: { kind: HeroLinesKind }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const styles = getComputedStyle(canvas);
    const field: Field = {
      ctx,
      width: 0,
      height: 0,
      px: -9999,
      py: -9999,
      pull: 0,
      accent: styles.getPropertyValue('--ed-orange').trim(),
      ink: styles.getPropertyValue('--ed-ink').trim(),
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0, inside: false };
    let start: number | null = null;
    let visible = true;
    let frame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      field.width = rect.width;
      field.height = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(field, kind, STILL_TIME);
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible) return;
      start ??= now;
      const rect = canvas.getBoundingClientRect();
      const tx = pointer.x - rect.left;
      const ty = pointer.y - rect.top;
      const near =
        pointer.inside &&
        tx > -POINTER_SLACK &&
        tx < field.width + POINTER_SLACK &&
        ty > -POINTER_SLACK &&
        ty < field.height + POINTER_SLACK;
      if (field.px < -9000) {
        field.px = tx;
        field.py = ty;
      }
      field.px += (tx - field.px) * 0.1;
      field.py += (ty - field.py) * 0.1;
      field.pull += ((near ? 1 : 0) - field.pull) * 0.06;
      draw(field, kind, (now - start) / 1000);
      frame = window.requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);
    if (reduce) return () => window.removeEventListener('resize', resize);

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = true;
    };
    const onLeave = () => {
      pointer.inside = false;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !frame) frame = window.requestAnimationFrame(tick);
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [kind]);

  return (
    <div className="ed-hero__band" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
