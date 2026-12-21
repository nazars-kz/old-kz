/**
 * Building blocks of the editorial page templates (platforms, industries, services):
 * design/templates/*.html, styles in src/site/theme/editorial.css (`ed-` classes).
 */
import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

import { localizeHref } from '@/core/i18n/href';

import { cx } from '../components/ui/cn';
import { cssVars } from './css-vars';

export { ordinal } from './format';
import { SplitTitle } from './split-title';

/** Anchors of the blocks; the top buttons scroll to them. */
export const EdAnchor = {
  cases: 'work',
  problems: 'problems',
  expertise: 'design',
  types: 'types',
  specifics: 'specifics',
  services: 'services',
  process: 'process',
  industries: 'industries',
  reviews: 'reviews',
  faq: 'faq',
  cta: 'talk',
  other: 'next',
  explore: 'explore',
} as const;

/** Delay step between the items of a list as they rise one after another (ms), and its cap. */
const STAGGER_STEP = 90;
const STAGGER_MAX = 8;

/** A block that fades up when it scrolls into view, `delay` ms after the block before it. */
export function reveal(delay = 0) {
  return { 'data-rv': '', style: delay ? cssVars({ '--d': delay }) : undefined };
}

/** The n-th item of a list: rises after the items before it. */
export function staggered(index: number, base = 0) {
  return reveal(base + Math.min(index, STAGGER_MAX) * STAGGER_STEP);
}

/** Text with `*stars*` around the words that are set apart (italic in titles, darker in quotes). */
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\*([^*]+)\*/)
        .map((part, index) => (index % 2 === 1 ? <em key={index}>{part}</em> : part))}
    </>
  );
}

/** The arrow of buttons, links, rows and cards. */
export function Arrow({ thin = false }: { thin?: boolean }) {
  return (
    <svg
      className="ed-arr"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={thin ? 1.6 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Small label with the orange square above a title. */
export function Label({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <p className="ed-label" {...reveal()}>
      {children}
    </p>
  );
}

interface LinkTarget {
  href: string;
  external?: boolean;
  /** Opens the contact panel; the link stays as the fallback without JavaScript. */
  drawer?: boolean;
}

/** A link of these pages: locale prefix for internal links, a new tab for external ones. */
export async function EdLink({
  href,
  external = false,
  drawer = false,
  label,
  children,
  ...rest
}: LinkTarget &
  Omit<ComponentProps<'a'>, 'href' | 'children' | 'aria-label'> & {
    label?: string;
    children: ReactNode;
  }) {
  if (external) {
    return (
      <a {...rest} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (href.startsWith('#')) {
    return (
      <a {...rest} href={href} aria-label={label}>
        {children}
      </a>
    );
  }
  return (
    <Link
      {...rest}
      href={await localizeHref(href)}
      aria-label={label}
      data-drawer={drawer ? 'book' : undefined}
      aria-haspopup={drawer ? 'dialog' : undefined}
    >
      {children}
    </Link>
  );
}

/** Black button with the sweep on hover; `line` is the outline variant without the arrow. */
export function EdButton({
  line = false,
  children,
  ...target
}: LinkTarget & { line?: boolean; children: ReactNode }) {
  return (
    <EdLink {...target} className={cx('ed-btn', line && 'ed-btn--line')}>
      {children}
      {line ? null : <Arrow />}
    </EdLink>
  );
}

/** Underlined text link with an arrow. */
export function EdTextLink({ children, ...target }: LinkTarget & { children: ReactNode }) {
  return (
    <EdLink {...target} className="ed-link">
      {children}
      <Arrow />
    </EdLink>
  );
}

/** Label, title split into lines as it appears, and an optional aside on the right. */
export function SectionHead({
  label,
  title,
  aside,
  gap = 'none',
}: {
  label: string;
  title: string;
  aside?: ReactNode;
  gap?: 'none' | 'md' | 'lg';
}) {
  return (
    <div
      className={cx('ed-head', gap === 'md' && 'ed-head--gap', gap === 'lg' && 'ed-head--gap-lg')}
    >
      <Label>{label}</Label>
      <SplitTitle text={title} />
      {aside ? (
        <div className="ed-head__aside" {...reveal(200)}>
          {aside}
        </div>
      ) : null}
    </div>
  );
}

/** A block of the page: the section landmark with its anchor and title id. */
export function EdSection({
  id,
  className,
  last = false,
  children,
}: {
  id: string;
  className?: string;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx('ed-sec', last && 'ed-sec--last', className)}>
      {children}
    </section>
  );
}
