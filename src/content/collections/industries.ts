/**
 * COLLECTION: industries (Healthcare, Logistics, Fintech, …). One template page per industry at
 * /industries/<slug>; editors add new industries in Pages → Blog & lists → Industries.
 * Design of the page: design/templates/healthcare.html (docs/project/TEMPLATES_ANALYSIS.md).
 *
 * Labels of the blocks live on the Industries list page (src/content/pages/industries.ts); the
 * partners, the "Let's talk" facts and the Clutch badge are the shared "Studio" section. Lists left
 * empty hide their block. An industry tile anywhere on the site without its own link leads to the
 * industry page with the same icon.
 */
import { defineCollection, MissingTranslation } from '@/core/content/collection';
import { f } from '@/core/content/fields';

import { INDUSTRY_ICONS } from '../editorial';
import {
  caseFields,
  cardItems,
  ctaTitleField,
  faqFields,
  heroFields,
  industryTiles,
  nameFields,
  reviewFields,
  rowItems,
  specificsFields,
  textItems,
} from './editorial-fields';
import { HEALTHCARE_INDUSTRY } from './industries-seed';

export const industries = defineCollection({
  id: 'industries',
  label: 'Industries',
  itemLabel: 'Industry',
  listPageId: 'industries',
  itemPath: '/industries/:slug',
  uiTexts: ['editorial', 'preview'],
  fields: {
    ...nameFields({ nav: 'Healthcare', card: 'Healthcare', cardBlock: 'Industries' }),
    icon: f.select({
      label: 'Icon',
      options: INDUSTRY_ICONS,
      localized: false,
      help: 'The icon of the industry tiles. Tiles with this icon and no link of their own lead to this page.',
    }),
    ...heroFields({ title: 'for *complex* products', secondary: 'Explore healthcare work' }),

    ...caseFields('Injury registry platform · Web'),

    problemsTitle: f.text({ label: 'Typical problems: title', max: 120 }),
    problems: textItems('Typical problems', 6),

    ...specificsFields(),

    ...reviewFields(),

    typesTitle: f.text({ label: 'What we design: title', max: 120 }),
    types: rowItems('What we design'),

    ...faqFields(),

    ctaTitle: ctaTitleField('Discuss your healthcare product directly with a partner'),

    exploreTitle: f.text({
      label: 'Explore: title',
      max: 120,
      help: 'The last block: services, platforms and other industries. The platform cards are the published platforms.',
    }),
    exploreServicesLabel: f.text({
      label: 'Explore: services label',
      max: 60,
      help: 'Small label above the service cards, e.g. “Services for healthcare”.',
    }),
    exploreServices: cardItems('Explore: services'),
    exploreIndustries: industryTiles('Explore: other industries'),
  },
  titleField: 'title',
  summaryField: 'description',
  sort: { by: 'order', direction: 'asc' },
  pageSize: 50,
  missingTranslation: MissingTranslation.Fallback,
  seed: [{ slug: 'healthcare', publishedAt: '2026-01-01', content: { en: HEALTHCARE_INDUSTRY } }],
});
