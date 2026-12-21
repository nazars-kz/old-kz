/**
 * PAGE: Platforms (/platforms). The list is the "Platforms" collection; each platform has a template
 * page at /platforms/<slug> (design: design/templates/saas.html).
 * This page also holds what every platform page shares: the small labels above the block titles and
 * the label of the breadcrumb. Partners, "Let's talk" facts and the Clutch badge are the shared
 * "Studio" section, also used by the industry and service templates.
 */
import { definePage, defineSection } from '@/core/content/define';
import { f } from '@/core/content/fields';
import { useShared } from '@/core/content/shared-section';

import { studioShared } from '../shared/studio';

/** Small labels above the block titles, the same on every platform page. */
const blockLabels = defineSection({
  id: 'labels',
  label: 'Platform pages: block labels',
  description:
    'The small label with the orange square above each block title of every platform page.',
  fields: {
    cases: f.text({ label: 'Case studies', max: 40 }),
    problems: f.text({ label: 'Typical problems', max: 40 }),
    expertise: f.text({ label: 'Expertise', max: 40 }),
    specifics: f.text({ label: 'Specifics', max: 40 }),
    services: f.text({ label: 'Services', max: 40 }),
    process: f.text({ label: 'Process', max: 40 }),
    industries: f.text({ label: 'Industries', max: 40 }),
    reviews: f.text({ label: 'Reviews', max: 40 }),
    faq: f.text({ label: 'FAQ', max: 40 }),
    cta: f.text({ label: 'Let’s talk', max: 40 }),
    other: f.text({ label: 'Other platforms', max: 40 }),
  },
});

export const platformsPage = definePage({
  id: 'platforms',
  path: '/platforms',
  label: 'Platforms',
  parent: null,
  uiTexts: ['editorial'],
  seo: {
    title: 'UI/UX Design for SaaS, Mobile Apps & Websites | K&Z Design',
    description:
      'Platforms K&Z Design designs for: SaaS and web apps, mobile apps and websites for software companies.',
  },
  sections: [
    defineSection({
      id: 'intro',
      label: 'Platforms list',
      description: 'The top of the /platforms page that lists every platform.',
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
        label: 'Platforms',
        title: 'Platforms we design for',
        text: 'SaaS and web apps, mobile apps and websites for software companies, led by the partners.',
        ctaTitle: 'Discuss your product directly with a partner',
      },
      labels: {
        cases: 'Selected work',
        problems: 'Typical problems',
        expertise: 'Expertise',
        specifics: 'Platform specifics',
        services: 'Services',
        process: 'How we work',
        industries: 'Industries',
        reviews: 'Clients say',
        faq: 'FAQ',
        cta: 'Let’s talk',
        other: 'Explore',
      },
    },
  },
});
