/**
 * Turns the stored content of an editorial template page (platform, industry, service) into the
 * props of its sections, so every template maps the shared blocks the same way.
 */
import type { ResolvedImage } from '@/core/content/define';
import type { LinkValue } from '@/core/content/fields';
import { localizeHref } from '@/core/i18n/href';
import { caseExists } from '@/content/cases';

import { pagePath } from '../navigation';
import { EdAnchor } from './parts';
import type { SliderLabels, SliderReview } from './review-slider';
import type { CaseRow } from './sections';

/** The UI strings of the `editorial` namespace these helpers need. */
type EditorialKey =
  | 'did'
  | 'problem'
  | 'result'
  | 'viewCase'
  | 'seeCase'
  | 'reviews'
  | 'previousReview'
  | 'nextReview'
  | 'reviewOf';
export type EditorialT = (key: EditorialKey, values?: Record<string, string | number>) => string;

/** The case study page of a slug, if it exists. */
export function caseHref(slug: string): string | null {
  return slug && caseExists(slug) ? `${pagePath('cases')}/${slug}` : null;
}

interface StoredCase {
  image: ResolvedImage | null;
  tag: string;
  name: string;
  did: string;
  problem: string;
  result: string;
  caseSlug: string;
}

/** Case rows; empty facts are left out, a row links only to an existing case page. */
export function caseRows(rows: readonly StoredCase[], t: EditorialT): CaseRow[] {
  return rows.map((row) => ({
    image: row.image,
    tag: row.tag,
    name: row.name,
    facts: [
      { term: t('did'), text: row.did },
      { term: t('problem'), text: row.problem },
      { term: t('result'), text: row.result },
    ].filter((fact) => fact.text),
    href: caseHref(row.caseSlug),
    viewLabel: t('viewCase'),
    linkLabel: t('seeCase', { name: row.name }),
  }));
}

interface StoredReview {
  quote: string;
  photo: ResolvedImage | null;
  name: string;
  role: string;
  caseName: string;
  caseImage: ResolvedImage | null;
  caseSlug: string;
}

/** Slides of the reviews slider; the case card leads to its case page or to the case rows. */
export async function reviewSlides(
  reviews: readonly StoredReview[],
  t: EditorialT,
  locale: string,
): Promise<SliderReview[]> {
  return Promise.all(
    reviews.map(async (review) => {
      const href = caseHref(review.caseSlug);
      return {
        quote: review.quote,
        photo: review.photo,
        name: review.name,
        role: review.role,
        caseName: review.caseName,
        caseImage: review.caseImage,
        caseHref: href ? await localizeHref(href, locale) : `#${EdAnchor.cases}`,
        caseLabel: t('seeCase', { name: review.caseName || review.name }),
      };
    }),
  );
}

export function reviewLabels(t: EditorialT, count: number): SliderLabels {
  return {
    region: t('reviews'),
    previous: t('previousReview'),
    next: t('nextReview'),
    ticks: Array.from({ length: count }, (_, index) =>
      t('reviewOf', { current: index + 1, total: count }),
    ),
  };
}

/** The parts of the shared "Studio" section the templates show. */
export interface StudioContent {
  partnersLabel: string;
  partnersNames: string;
  partnersPhotos: ReadonlyArray<{ photo: ResolvedImage | null }>;
  clutchTitle: string;
  clutchRating: string;
  clutchReviews: string;
  clutchLink: LinkValue;
}

export function heroPartners(studio: StudioContent) {
  return {
    label: studio.partnersLabel,
    names: studio.partnersNames,
    photos: studio.partnersPhotos.map((entry) => entry.photo),
  };
}

export function clutchBadge(studio: StudioContent) {
  return {
    title: studio.clutchTitle,
    rating: studio.clutchRating,
    reviews: studio.clutchReviews,
    link: studio.clutchLink,
    logoAlt: studio.clutchLink.label,
  };
}

/** Specifics points; the tags are stored one per line. */
export function specificsItems(
  items: ReadonlyArray<{ title: string; text: string; tags: string }>,
) {
  return items.map((item) => ({
    title: item.title,
    text: item.text,
    tags: item.tags
      .split('\n')
      .map((tag) => tag.trim())
      .filter(Boolean),
  }));
}
