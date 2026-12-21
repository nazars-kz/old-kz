/**
 * Platform page template (/platforms/<slug>): design/templates/saas.html. The texts of the page are
 * the platform item; block labels and the "Studio" parts (partners, Let's talk, Clutch) come from the
 * Platforms list page. Lists left empty hide their block.
 */
import { getTranslations } from 'next-intl/server';

import type { CollectionItemViewProps } from '@/core/collections/item-route';
import { getCollectionList } from '@/core/collections/loader';
import { getPageContent } from '@/core/content/loader';
import { localizeHref } from '@/core/i18n/href';
import { caseExists } from '@/content/cases';

import { PreviewNotice } from '../components/preview-notice';
import { EditorialRoot } from '../editorial/motion';
import { EdAnchor } from '../editorial/parts';
import {
  EditorialCards,
  EditorialCases,
  EditorialColumns,
  EditorialCta,
  EditorialFaq,
  EditorialHero,
  EditorialProcess,
  EditorialReviews,
  EditorialRows,
  EditorialSpecifics,
  EditorialTiles,
} from '../editorial/sections';
import { pagePath } from '../navigation';
import { editorialFontVariables } from '../theme/fonts';

/** The case study page of a slug, if it exists. */
function caseHref(slug: string): string | null {
  return slug && caseExists(slug) ? `${pagePath('cases')}/${slug}` : null;
}

export async function PlatformView({
  item,
  locale,
  preview,
}: CollectionItemViewProps<'platforms'>) {
  const [t, page, { items }] = await Promise.all([
    getTranslations('editorial'),
    getPageContent('platforms', locale),
    getCollectionList('platforms', locale),
  ]);
  const c = item.content;
  const { labels, studio } = page;
  const listPath = pagePath('platforms');
  const contact = { href: pagePath('contact-us'), label: t('discuss') };

  const reviews = await Promise.all(
    c.reviews.map(async (review) => {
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

  const others = items
    .filter((other) => other.slug !== item.slug)
    .map((other) => ({
      title: other.content.cardTitle || other.content.navLabel || other.content.title,
      text: other.content.cardText,
      link: { label: other.content.title, href: `${listPath}/${other.slug}`, external: false },
    }));

  return (
    <EditorialRoot className={editorialFontVariables}>
      {preview ? <PreviewNotice returnTo={item.href} /> : null}
      <EditorialHero
        crumbs={[{ label: page.intro.label, href: listPath }, { label: c.navLabel || c.title }]}
        crumbLabel={t('breadcrumb')}
        title={c.heroTitle || c.title}
        text={c.heroText}
        contact={contact}
        secondary={c.heroSecondary}
        partners={{
          label: studio.partnersLabel,
          names: studio.partnersNames,
          photos: studio.partnersPhotos.map((entry) => entry.photo),
        }}
        lines={c.heroLines ?? 'growth'}
      />
      <EditorialCases
        label={labels.cases}
        title={c.casesTitle}
        text={c.casesText}
        all={{ label: t('allProjects'), href: pagePath('cases') }}
        rows={c.cases.map((row) => {
          const href = caseHref(row.caseSlug);
          return {
            image: row.image,
            tag: row.tag,
            name: row.name,
            facts: [
              { term: t('did'), text: row.did },
              { term: t('problem'), text: row.problem },
              { term: t('result'), text: row.result },
            ].filter((fact) => fact.text),
            href,
            viewLabel: t('viewCase'),
            linkLabel: t('seeCase', { name: row.name }),
          };
        })}
      />
      <EditorialColumns
        id={EdAnchor.problems}
        label={labels.problems}
        title={c.problemsTitle}
        items={c.problems}
      />
      <EditorialRows
        id={EdAnchor.expertise}
        label={labels.expertise}
        title={c.expertiseTitle}
        items={c.expertise}
      />
      <EditorialSpecifics
        id={EdAnchor.specifics}
        label={labels.specifics}
        title={c.specificsTitle}
        text={c.specificsText}
        items={c.specifics}
      />
      <EditorialCards
        id={EdAnchor.services}
        label={labels.services}
        title={c.servicesTitle}
        items={c.services}
      />
      <EditorialProcess
        label={labels.process}
        title={c.processTitle}
        text={c.processText}
        question={c.processQuestion || t('stages')}
        stages={c.stages.map((stage) => ({
          name: stage.name,
          text: stage.text,
          steps: [
            { title: stage.step1Title, text: stage.step1Text },
            { title: stage.step2Title, text: stage.step2Text },
          ].filter((step) => step.title),
        }))}
        divider={c.processDivider}
        steps={c.steps}
      />
      <EditorialTiles
        id={EdAnchor.industries}
        label={labels.industries}
        title={c.industriesTitle}
        items={c.industries}
      />
      <EditorialReviews
        label={labels.reviews}
        title={c.reviewsTitle}
        clutch={{
          title: studio.clutchTitle,
          rating: studio.clutchRating,
          reviews: studio.clutchReviews,
          link: studio.clutchLink,
          logoAlt: studio.clutchLink.label,
        }}
        reviews={reviews}
        labels={{
          region: t('reviews'),
          previous: t('previousReview'),
          next: t('nextReview'),
          ticks: reviews.map((_, index) =>
            t('reviewOf', { current: index + 1, total: reviews.length }),
          ),
        }}
      />
      <EditorialFaq
        label={labels.faq}
        title={c.faqTitle}
        ask={{ href: contact.href, label: t('askQuestion') }}
        items={c.faq}
      />
      <EditorialCta
        label={labels.cta}
        title={c.ctaTitle}
        facts={studio.ctaFacts}
        contact={contact}
        note={studio.ctaNote}
        people={studio.people}
      />
      <EditorialCards
        id={EdAnchor.other}
        label={labels.other}
        title={c.otherTitle}
        items={others}
        last
      />
    </EditorialRoot>
  );
}
