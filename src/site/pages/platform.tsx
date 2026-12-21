/**
 * Platform page template (/platforms/<slug>): design/templates/saas.html. The texts of the page are
 * the platform item; block labels and the "Studio" parts (partners, Let's talk, Clutch) come from the
 * Platforms list page. Lists left empty hide their block.
 */
import { getTranslations } from 'next-intl/server';

import type { CollectionItemViewProps } from '@/core/collections/item-route';
import { getCollectionList } from '@/core/collections/loader';
import { getPageContent } from '@/core/content/loader';

import { PreviewNotice } from '../components/preview-notice';
import { linkIndustryTiles } from '../editorial/industry-links';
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
import {
  caseRows,
  clutchBadge,
  heroPartners,
  reviewLabels,
  reviewSlides,
  specificsItems,
} from '../editorial/view-data';
import { pagePath } from '../navigation';
import { editorialFontVariables } from '../theme/fonts';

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

  const [reviews, industries] = await Promise.all([
    reviewSlides(c.reviews, t, locale),
    linkIndustryTiles(c.industries, locale),
  ]);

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
        partners={heroPartners(studio)}
        lines={c.heroLines ?? 'growth'}
      />
      <EditorialCases
        label={labels.cases}
        title={c.casesTitle}
        text={c.casesText}
        all={{ label: t('allProjects'), href: pagePath('cases') }}
        rows={caseRows(c.cases, t)}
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
        items={specificsItems(c.specifics)}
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
        items={industries}
      />
      <EditorialReviews
        label={labels.reviews}
        title={c.reviewsTitle}
        clutch={clutchBadge(studio)}
        reviews={reviews}
        labels={reviewLabels(t, reviews.length)}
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
