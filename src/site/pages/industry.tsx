/**
 * Industry page template (/industries/<slug>): design/templates/healthcare.html. The texts of the page
 * are the industry item; block labels come from the Industries list page and the "Studio" parts
 * (partners, Let's talk, Clutch) from the shared section. Lists left empty hide their block.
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
  EditorialCases,
  EditorialColumns,
  EditorialCta,
  EditorialExplore,
  EditorialFaq,
  EditorialHero,
  EditorialReviews,
  EditorialRows,
  EditorialSpecifics,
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

export async function IndustryView({
  item,
  locale,
  preview,
}: CollectionItemViewProps<'industries'>) {
  const c = item.content;
  const [t, page, platforms, otherIndustries] = await Promise.all([
    getTranslations('editorial'),
    getPageContent('industries', locale),
    getCollectionList('platforms', locale),
    linkIndustryTiles(c.exploreIndustries, locale),
  ]);
  const reviews = await reviewSlides(c.reviews, t, locale);
  const { labels, studio } = page;
  const contact = { href: pagePath('contact-us'), label: t('discuss') };
  const platformsPath = pagePath('platforms');

  return (
    <EditorialRoot className={editorialFontVariables}>
      {preview ? <PreviewNotice returnTo={item.href} /> : null}
      <EditorialHero
        crumbs={[
          { label: page.intro.label, href: pagePath('industries') },
          { label: c.navLabel || c.title },
        ]}
        crumbLabel={t('breadcrumb')}
        title={c.heroTitle || c.title}
        text={c.heroText}
        contact={contact}
        secondary={c.heroSecondary}
        partners={heroPartners(studio)}
        lines={c.heroLines ?? 'pulse'}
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
      <EditorialSpecifics
        id={EdAnchor.specifics}
        label={labels.specifics}
        title={c.specificsTitle}
        text={c.specificsText}
        items={specificsItems(c.specifics)}
      />
      <EditorialReviews
        label={labels.reviews}
        title={c.reviewsTitle}
        clutch={clutchBadge(studio)}
        reviews={reviews}
        labels={reviewLabels(t, reviews.length)}
      />
      <EditorialRows
        id={EdAnchor.types}
        label={labels.types}
        title={c.typesTitle}
        items={c.types}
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
      <EditorialExplore
        label={labels.explore}
        title={c.exploreTitle}
        groups={[
          { label: c.exploreServicesLabel, kind: 'cards', items: c.exploreServices },
          {
            label: labels.explorePlatforms,
            kind: 'cards',
            items: platforms.items.map((platform) => ({
              title: platform.content.cardTitle || platform.content.navLabel,
              text: platform.content.cardText,
              link: {
                label: platform.content.title,
                href: `${platformsPath}/${platform.slug}`,
                external: false,
              },
            })),
          },
          {
            label: labels.exploreIndustries,
            kind: 'tiles',
            items: otherIndustries.filter((tile) => tile.icon !== c.icon),
          },
        ]}
      />
    </EditorialRoot>
  );
}
