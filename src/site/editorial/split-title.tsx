'use client';

import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { cx } from '../components/ui/cn';
import { cssVars } from './css-vars';

/** Words closer than this (px) to the top of the line before count as the same line. */
const LINE_TOLERANCE = 4;
/** The title starts to rise when its top passes this margin from the bottom of the viewport. */
const REVEAL_MARGIN = '0px 0px -12% 0px';
/** Re-measure the lines this long after the last resize (ms). */
const RESIZE_DELAY = 200;

interface Word {
  text: string;
  em: boolean;
}

/** `*stars*` mark italic words; the rest is split on spaces. */
function toWords(text: string): Word[] {
  return text.split(/\*([^*]+)\*/).flatMap((part, index) =>
    part
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ text: word, em: index % 2 === 1 })),
  );
}

function WordText({ word }: { word: Word }) {
  return word.em ? <em>{word.text}</em> : <>{word.text}</>;
}

/**
 * A section title that rises line by line as it scrolls into view (the lines are the ones the
 * browser actually draws, measured after the fonts load and again after a resize). Without
 * JavaScript, or before the measure, it is plain text.
 */
export function SplitTitle({ text, className }: { text: string; className?: string }) {
  const words = useMemo(() => toWords(text), [text]);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [lines, setLines] = useState<number[][] | null>(null);
  const [shown, setShown] = useState(false);

  const measure = useCallback(() => {
    const element = titleRef.current;
    if (!element) return;
    const spans = Array.from(element.querySelectorAll<HTMLElement>('[data-word]'));
    const groups: number[][] = [];
    let top: number | null = null;
    spans.forEach((span, index) => {
      const offset = span.offsetTop;
      if (top === null || Math.abs(offset - top) > LINE_TOLERANCE) {
        groups.push([]);
        top = offset;
      }
      groups[groups.length - 1]?.push(index);
    });
    setLines(groups);
  }, []);

  // Measure once the words are laid out as plain text (first time and after each resize).
  useLayoutEffect(() => {
    if (lines === null && document.fonts.status === 'loaded') measure();
  }, [lines, measure]);

  useEffect(() => {
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) setLines(null);
    });
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setLines(null), RESIZE_DELAY);
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const element = titleRef.current;
    if (!element || shown) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: REVEAL_MARGIN },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <h2 ref={titleRef} className={cx('ed-h2 ed-split', shown && 'is-shown', className)}>
      {lines === null
        ? words.map((word, index) => (
            <Fragment key={index}>
              {index > 0 ? ' ' : null}
              <span data-word="">
                <WordText word={word} />
              </span>
            </Fragment>
          ))
        : lines.map((line, lineIndex) => (
            <span key={lineIndex} className="ln">
              <span style={cssVars({ '--li': lineIndex })}>
                {line.map((wordIndex, position) => {
                  const word = words[wordIndex];
                  return word ? (
                    <Fragment key={wordIndex}>
                      {position > 0 ? ' ' : null}
                      <WordText word={word} />
                    </Fragment>
                  ) : null;
                })}
              </span>
            </span>
          ))}
    </h2>
  );
}
