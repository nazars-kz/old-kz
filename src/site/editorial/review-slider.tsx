'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';

import type { ResolvedImage } from '@/core/content/define';

import { cx } from '../components/ui/cn';
import { cssVars } from './css-vars';

export interface SliderReview {
  quote: string;
  photo: ResolvedImage | null;
  name: string;
  role: string;
  caseName: string;
  caseImage: ResolvedImage | null;
  caseHref: string;
  /** "See the VidSprint case". */
  caseLabel: string;
}

export interface SliderLabels {
  region: string;
  previous: string;
  next: string;
  /** One per review: "Review 1 of 3". */
  ticks: readonly string[];
}

/** Autoplay: time per review (ms), and the radius of its progress ring on the thread. */
const AUTO_MS = 8000;
const RING_R = 11;
const RING_LENGTH = 2 * Math.PI * RING_R;
/** Height of the thread (px) and its middle line. */
const THREAD_H = 64;
const THREAD_MID = 32;
/** A drag farther than this (px) changes the review. */
const SWIPE_MIN = 60;
/** Offset of the review that leaves (px) and how long it takes (ms). */
const LEAVE_SHIFT = 48;
const LEAVE_MS = 1000;
/** Length of the soft wave on the case picture (ms) and its strength. */
const WAVE_MS = 900;
const WAVE_SCALE = 26;
const WAVE_FILTER_ID = 'ed-rev-wave';

interface Run {
  text: string;
  em: boolean;
}

/** Words of a quote; `*stars*` mark the darker words. Punctuation stays with its word. */
function toWords(quote: string): Run[][] {
  const words: Run[][] = [];
  let word: Run[] = [];
  quote.split(/\*([^*]+)\*/).forEach((part, index) => {
    const em = index % 2 === 1;
    part.split(/(\s+)/).forEach((piece) => {
      if (!piece) return;
      if (/^\s+$/.test(piece)) {
        if (word.length) words.push(word);
        word = [];
        return;
      }
      word.push({ text: piece, em });
    });
  });
  if (word.length) words.push(word);
  return words;
}

function Quote({ quote }: { quote: string }) {
  const words = useMemo(() => toWords(quote), [quote]);
  return (
    <blockquote>
      {words.map((runs, index) => (
        <span key={index}>
          {index > 0 ? ' ' : null}
          <span className="ed-w" style={cssVars({ '--i': index })}>
            {runs.map((run, runIndex) =>
              run.em ? <em key={runIndex}>{run.text}</em> : <span key={runIndex}>{run.text}</span>,
            )}
          </span>
        </span>
      ))}
    </blockquote>
  );
}

/** Positions of the ticks along the thread, as shares of its width. */
function tickShares(count: number): number[] {
  if (count === 3) return [0.3, 0.62, 0.9];
  return Array.from({ length: count }, (_, i) => 0.3 + i * (0.6 / Math.max(1, count - 1)));
}

/**
 * Reviews, one at a time: the words of the quote rise in turn, the thread under it carries a tick
 * per review and a dot that glides to the current one, with the ring of the 8-second autoplay
 * (paused while the pointer is over the quote, while it has focus and off screen). Arrows, the
 * keyboard (← →), the ticks and a swipe change the review.
 */
export function ReviewSlider({
  reviews,
  labels,
}: {
  reviews: readonly SliderReview[];
  labels: SliderLabels;
}) {
  const count = reviews.length;
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [announce, setAnnounce] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const figures = useRef<Array<HTMLElement | null>>([]);
  const thread = useRef<SVGSVGElement>(null);
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  const state = useRef({ current: 0, progress: 0, paused: false, inView: false, started: false });
  const shares = useMemo(() => tickShares(count), [count]);

  const go = useCallback(
    (target: number, manual = false) => {
      const from = state.current.current;
      const next = (target + count) % count;
      state.current.progress = 0;
      if (manual) setAnnounce(true);
      if (next !== from && state.current.started) {
        const forward = next > from || (from === count - 1 && next === 0);
        const old = figures.current[from];
        old?.style.setProperty('--ed-x', `${(forward ? -1 : 1) * LEAVE_SHIFT}px`);
        setLeaving(from);
        window.setTimeout(() => {
          old?.style.removeProperty('--ed-x');
          setLeaving((value) => (value === from ? null : value));
        }, LEAVE_MS);
      }
      figures.current[next]?.style.removeProperty('--ed-x');
      state.current.current = next;
      state.current.started = true;
      setCurrent(next);
      setStarted(true);
    },
    [count],
  );

  // Start when the quote scrolls into view; pause the autoplay off screen.
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        state.current.inView = entries.some((entry) => entry.isIntersecting);
        if (state.current.inView && !state.current.started) go(0);
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [go]);

  // The thread: a gentle wave, the dot gliding to the current tick, the autoplay ring.
  useEffect(() => {
    const svg = thread.current;
    if (!svg || count < 2) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const passed = svg.querySelector<SVGPathElement>('.ln');
    const ahead = svg.querySelector<SVGPathElement>('.tr');
    const dot = svg.querySelector<SVGCircleElement>('.dt');
    const ring = svg.querySelector<SVGCircleElement>('.rg');
    const ticks = Array.from(svg.querySelectorAll<SVGGElement>('g'));
    let width = 1;
    let dotX = 0;
    let velocity = 0;
    let last = 0;
    let frame = 0;

    const tickX = (i: number) => width * (shares[i] ?? 0);
    const waveY = (x: number, t: number) =>
      THREAD_MID +
      2.2 * Math.sin(x / 260 + t * 0.00055) +
      1.5 * Math.sin(x / 97 - t * 0.0008) +
      velocity * 9 * Math.exp(-Math.pow((x - dotX) / 160, 2));
    const path = (a: number, b: number, t: number) => {
      let d = '';
      for (let x = a; x < b; x += 16)
        d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${waveY(x, t).toFixed(2)}`;
      return `${d}L${b.toFixed(1)} ${waveY(b, t).toFixed(2)}`;
    };
    const size = () => {
      const share = width > 1 ? dotX / width : null;
      width = svg.getBoundingClientRect().width || window.innerWidth;
      svg.setAttribute('viewBox', `0 0 ${width} ${THREAD_H}`);
      dotX = share === null ? tickX(state.current.current) : share * width;
    };

    const tick = (t: number) => {
      const step = last ? Math.min(64, t - last) : 16;
      last = t;
      const target = tickX(state.current.current);
      const nx = reduce ? target : dotX + (target - dotX) * (1 - Math.pow(0.0016, step / 1000));
      velocity = reduce ? 0 : Math.max(-1, Math.min(1, (nx - dotX) / 18));
      dotX = nx;
      const { inView, paused, started: running } = state.current;
      if (inView && !paused && running && !document.hidden && !reduce) {
        state.current.progress += step / AUTO_MS;
        if (state.current.progress >= 1) go(state.current.current + 1);
      }
      const y = waveY(dotX, t);
      passed?.setAttribute('d', path(-12, dotX, t));
      ahead?.setAttribute('d', path(dotX, width + 12, t));
      ticks.forEach((group, i) => {
        const x = tickX(i);
        const ty = waveY(x, t);
        for (const circle of Array.from(group.children)) {
          circle.setAttribute('cx', String(x));
          circle.setAttribute('cy', String(ty));
        }
      });
      for (const circle of [dot, ring]) {
        circle?.setAttribute('cx', String(dotX));
        circle?.setAttribute('cy', String(y));
      }
      ring?.setAttribute('transform', `rotate(-90 ${dotX.toFixed(1)} ${y.toFixed(1)})`);
      ring?.setAttribute(
        'stroke-dasharray',
        `${(state.current.progress * RING_LENGTH).toFixed(1)} 80`,
      );
      frame = window.requestAnimationFrame(tick);
    };

    size();
    window.addEventListener('resize', size);
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', size);
    };
  }, [count, shares, go]);

  const wave = useRef(0);
  const playWave = (card: HTMLElement) => {
    const map = displacement.current;
    if (!map || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = ++wave.current;
    const start = performance.now();
    card.classList.add('is-wave');
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / WAVE_MS);
      map.setAttribute('scale', (Math.sin(k * Math.PI) * WAVE_SCALE).toFixed(1));
      if (k < 1 && id === wave.current) window.requestAnimationFrame(step);
      else if (k >= 1) card.classList.remove('is-wave');
    };
    window.requestAnimationFrame(step);
  };

  // Drag or swipe.
  const drag = useRef<{ x: number; dx: number } | null>(null);
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button, a, .ed-rev__nav')) return;
    drag.current = { x: event.clientX, dx: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const active = drag.current;
    const figure = figures.current[state.current.current];
    if (!active || !figure) return;
    active.dx = event.clientX - active.x;
    figure.style.setProperty('--ed-x', `${active.dx * 0.6}px`);
    figure.style.setProperty('--ed-o', String(1 - Math.min(0.6, Math.abs(active.dx) / 500)));
  };
  const onPointerEnd = () => {
    const active = drag.current;
    if (!active) return;
    drag.current = null;
    const figure = figures.current[state.current.current];
    figure?.style.removeProperty('--ed-o');
    if (Math.abs(active.dx) > SWIPE_MIN) go(state.current.current + (active.dx < 0 ? 1 : -1), true);
    else figure?.style.removeProperty('--ed-x');
  };

  const pause = (paused: boolean) => {
    state.current.paused = paused;
  };

  if (count === 0) return null;

  return (
    <>
      <div
        ref={stage}
        className="ed-rev__stage"
        role="region"
        aria-roledescription="carousel"
        aria-label={labels.region}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') go(state.current.current - 1, true);
          if (event.key === 'ArrowRight') go(state.current.current + 1, true);
        }}
        onMouseEnter={() => pause(true)}
        onMouseLeave={() => pause(false)}
        onFocus={() => pause(true)}
        onBlur={() => pause(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <div aria-live={announce ? 'polite' : 'off'} className="ed-rev__live">
          {reviews.map((review, index) => (
            <figure
              key={index}
              ref={(element) => {
                figures.current[index] = element;
              }}
              className={cx(
                'ed-q',
                (started ? index === current : index === 0) && 'is-on',
                index === leaving && index !== current && 'is-leave',
              )}
              aria-hidden={(started ? index !== current : index !== 0) || undefined}
            >
              <Quote quote={review.quote} />
              <figcaption>
                {review.photo ? (
                  <Image
                    src={review.photo.src}
                    alt=""
                    width={44}
                    height={44}
                    sizes="44px"
                    loading="lazy"
                  />
                ) : null}
                <span>
                  <b>{review.name}</b>
                  {review.role ? <small>{review.role}</small> : null}
                </span>
              </figcaption>
              {review.caseImage ? (
                <a
                  className="ed-q__card"
                  href={review.caseHref}
                  aria-label={review.caseLabel}
                  tabIndex={index === current ? undefined : -1}
                  onMouseEnter={(event) => playWave(event.currentTarget)}
                >
                  <Image
                    src={review.caseImage.src}
                    alt=""
                    width={256}
                    height={144}
                    sizes="256px"
                    loading="lazy"
                  />
                  {review.caseName ? <span>{review.caseName}</span> : null}
                </a>
              ) : null}
            </figure>
          ))}
        </div>
        {count > 1 ? (
          <div className="ed-rev__nav">
            <button
              className="ed-arrow"
              type="button"
              aria-label={labels.previous}
              onClick={() => go(state.current.current - 1, true)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              className="ed-arrow"
              type="button"
              aria-label={labels.next}
              onClick={() => go(state.current.current + 1, true)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        ) : null}
        <svg className="ed-rev__defs" aria-hidden="true">
          <filter id={WAVE_FILTER_ID}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.04"
              numOctaves={2}
              seed={3}
              result="n"
            />
            <feDisplacementMap
              ref={displacement}
              in="SourceGraphic"
              in2="n"
              scale={0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      </div>
      {count > 1 ? (
        <svg ref={thread} className="ed-rev__thread" role="group" aria-label={labels.region}>
          <path className="tr" />
          <path className="ln" />
          {reviews.map((_, index) => (
            <g
              key={index}
              role="button"
              tabIndex={0}
              aria-label={labels.ticks[index]}
              aria-current={index === current || undefined}
              onClick={() => go(index, true)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  go(index, true);
                }
              }}
            >
              <circle className="tk" r={3} />
              <circle className="hit" r={18} />
            </g>
          ))}
          <circle className="rg" r={RING_R} />
          <circle className="dt" r={5} />
        </svg>
      ) : null}
    </>
  );
}
