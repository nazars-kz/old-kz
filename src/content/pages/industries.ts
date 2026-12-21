/**
 * PAGE: Industries (/industries). The list is the "Industries" collection; each industry has a
 * template page at /industries/<slug> (design: design/templates/healthcare.html).
 * This page also holds what every industry page shares: the small labels above the block titles and
 * the label of the breadcrumb. Partners, "Let's talk" facts and the Clutch badge are the shared
 * "Studio" section.
 */
import { definePage, defineSection } from '@/core/content/define';
import { f } from '@/core/content/fields';
import { useShared } from '@/core/content/shared-section';

import { studioShared } from '../shared/studio';

/** Small labels above the block titles, the same on every industry page. */
const blockLabels = defineSection({
  id: 'labels',
  label: 'Industry pages: block labels',
  description:
    'The small label with the orange square above each block title of every industry page.',
  fields: {
    cases: f.text({ label: 'Case studies', max: 40 }),
    problems: f.text({ label: 'Typical problems', max: 40 }),
    specifics: f.text({ label: 'Specifics', max: 40 }),
    reviews: f.text({ label: 'Reviews', max: 40 }),
    types: f.text({ label: 'What we design', max: 40 }),
    faq: f.text({ label: 'FAQ', max: 40 }),
    cta: f.text({ label: 'Let’s talk', max: 40 }),
    explore: f.text({ label: 'Explore', max: 40 }),
    explorePlatforms: f.text({
      label: 'Explore: platforms label',
      max: 40,
      help: 'Small label above the platform cards of the last block.',
    }),
    exploreIndustries: f.text({
      label: 'Explore: other industries label',
      max: 40,
      help: 'Small label above the industry tiles of the last block.',
    }),
  },
});

export const industriesPage = definePage({
  id: 'industries',
  path: '/industries',
  label: 'Industries',
  parent: null,
  uiTexts: ['editorial'],
  seo: {
    title: 'UI/UX Design for Healthcare, Fintech, Logistics & More | K&Z Design',
    description:
      'Industries K&Z Design designs for: complex web apps, dashboards and mobile apps for healthcare, logistics, fintech and other fields.',
  },
  sections: [
    defineSection({
      id: 'intro',
      label: 'Industries list',
      description: 'The top of the /industries page that lists every industry.',
      fields: {
        label: f.text({ label: 'Label', max: 40 }),
        title: f.text({ label: 'Title', required: true, max: 120 }),
        text: f.textarea({ label: 'Text', max: 400, rows: 3 }),
        ctaTitle: f.text({
          label: 'Let’s talk: title',
          max: 120,
          help: 'Title of the “Let’s talk” block at the bottom of this page.',
        }),
      },
    }),
    blockLabels,
    useShared(studioShared),
  ],
  seed: {
    en: {
      intro: {
        label: 'Industries',
        title: 'Industries we design for',
        text: 'Complex products with many user roles and interconnected workflows, led by the partners.',
        ctaTitle: 'Discuss your product directly with a partner',
      },
      labels: {
        cases: 'Selected work',
        problems: 'Typical problems',
        specifics: 'Industry specifics',
        reviews: 'Clients say',
        types: 'What we design',
        faq: 'FAQ',
        cta: 'Let’s talk',
        explore: 'Explore',
        explorePlatforms: 'Platforms',
        exploreIndustries: 'Other industries',
      },
    },
  },
});
