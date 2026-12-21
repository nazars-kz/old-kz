'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { cx } from '../components/ui/cn';

/** Blocks that fade up (`[data-rv]`) and photos that open from the bottom (`.ed-clip`). */
const TARGETS = '[data-rv], .ed-clip';
/** A block starts when its top passes this margin from the bottom of the viewport. */
const REVEAL_MARGIN = '0px 0px -10% 0px';
/** After its clip opens, a photo drops the transition so its hover zoom reacts at once (ms). */
const CLIP_DONE_AFTER = 2400;

/**
 * Root of an editorial page. With JavaScript and motion allowed it arms the scroll entrances
 * (`ed-motion`); each block gets `is-shown` as it scrolls into view. Without JavaScript, or with
 * "reduce motion" on, nothing is armed and the page is simply shown.
 */
export function EditorialRoot({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timers = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          target.classList.add('is-shown');
          observer.unobserve(target);
          if (target.classList.contains('ed-clip')) {
            const delay = Number.parseFloat(target.style.getPropertyValue('--d')) || 0;
            const timer = window.setTimeout(() => {
              target.classList.add('is-done');
              timers.delete(timer);
            }, CLIP_DONE_AFTER + delay);
            timers.add(timer);
          }
        }
      },
      { rootMargin: REVEAL_MARGIN },
    );
    const targets = element.querySelectorAll<HTMLElement>(TARGETS);
    element.classList.add('ed-motion');
    for (const target of targets) observer.observe(target);

    return () => {
      observer.disconnect();
      for (const timer of timers) window.clearTimeout(timer);
      element.classList.remove('ed-motion');
      for (const target of targets) target.classList.remove('is-shown', 'is-done');
    };
  }, []);

  return (
    <div ref={root} className={cx('ed', className)}>
      {children}
    </div>
  );
}
