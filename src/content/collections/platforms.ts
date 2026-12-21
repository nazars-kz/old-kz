/**
 * COLLECTION: platforms (SaaS & web apps, Mobile apps, Websites, …). One template page per platform
 * at /platforms/<slug>; editors add new platforms in Pages → Blog & lists → Platforms and they appear
 * in the menu, in the footer, on the Home tabs and in "Other platforms" automatically.
 * Design of the page: design/templates/saas.html (docs/project/TEMPLATES_ANALYSIS.md).
 *
 * Labels of the blocks, the partners, the "Let's talk" facts and the Clutch badge are the same on every
 * platform page: they live on the Platforms list page (src/content/pages/platforms.ts) and in the
 * shared "Studio" section. Lists left empty hide their block.
 */
import { defineCollection, MissingTranslation } from '@/core/content/collection';
import { f } from '@/core/content/fields';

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
import { SAAS_PLATFORM } from './platforms-seed';

export const platforms = defineCollection({
  id: 'platforms',
  label: 'Platforms',
  itemLabel: 'Platform',
  listPageId: 'platforms',
  itemPath: '/platforms/:slug',
  uiTexts: ['services', 'editorial', 'preview'],
  fields: {
    ...nameFields({ nav: 'SaaS & web apps', card: 'Mobile apps', cardBlock: 'Other platforms' }),
    menuTitle: f.text({
      label: 'Menu: card title',
      max: 40,
      help: 'Title on the card of the menu and in the footer, e.g. “SaaS web apps”.',
    }),
    menuImage: f.image({
      label: 'Menu: card picture',
      localized: false,
      recommendedSize: '640×400',
      help: 'Cover of the card in the menu.',
    }),
    pillLabel: f.text({
      label: 'Home: short tab name',
      max: 20,
      help: 'Button label of the Services block on phones, e.g. “Saas”.',
    }),
    homeTitle: f.text({
      label: 'Home: title',
      max: 60,
      help: 'Title of the platform in the Home “Our Services” block and its tab name.',
    }),
    homeText: f.textarea({ label: 'Home: description', max: 500 }),
    homeItems: f.list({
      label: 'Home: what we do',
      of: f.text({ max: 80 }),
      max: 8,
      help: 'The numbered list on the right of the Home “Our Services” block.',
    }),
    ...heroFields({ title: '*SaaS* UI/UX', secondary: 'Explore our work' }),

    ...caseFields('Order management & CRM for marketing agencies · SaaS · Web'),

    problemsTitle: f.text({ label: 'Typical problems: title', max: 120 }),
    problems: textItems('Typical problems', 6),

    expertiseTitle: f.text({ label: 'Expertise: title', max: 120 }),
    expertise: rowItems('Expertise'),

    ...specificsFields(),

    servicesTitle: f.text({ label: 'Services: title', max: 120 }),
    services: cardItems('Services'),

    processTitle: f.text({ label: 'Process: title', max: 120 }),
    processText: f.textarea({ label: 'Process: text', max: 300, rows: 2 }),
    processQuestion: f.text({
      label: 'Process: question',
      max: 80,
      help: 'Above the stage cards, e.g. “Where is your product now?”.',
    }),
    stages: f.list({
      label: 'Process: stages',
      itemLabelField: 'name',
      max: 4,
      help: 'The cards on the left. The chosen card shows its own first two steps; the common steps follow.',
      of: {
        name: f.text({ label: 'Name', required: true, max: 40 }),
        text: f.text({ label: 'Text', max: 100 }),
        step1Title: f.text({ label: 'Step 1: title', max: 60 }),
        step1Text: f.textarea({ label: 'Step 1: text', max: 240, rows: 2 }),
        step2Title: f.text({ label: 'Step 2: title', max: 60 }),
        step2Text: f.textarea({ label: 'Step 2: text', max: 240, rows: 2 }),
      },
    }),
    processDivider: f.text({
      label: 'Process: divider',
      max: 60,
      help: 'The pill between the stage steps and the common steps, e.g. “Then, for every project”.',
    }),
    steps: f.list({
      label: 'Process: common steps',
      itemLabelField: 'title',
      max: 8,
      help: 'Numbered after the two stage steps.',
      of: {
        title: f.text({ label: 'Title', required: true, max: 60 }),
        text: f.textarea({ label: 'Text', max: 300, rows: 3 }),
      },
    }),

    industriesTitle: f.text({ label: 'Industries: title', max: 120 }),
    industries: industryTiles('Industries'),

    ...reviewFields(),

    ...faqFields(),

    ctaTitle: ctaTitleField('Discuss your SaaS product directly with a partner'),
    otherTitle: f.text({
      label: 'Other platforms: title',
      max: 80,
      help: 'The cards are the other published platforms.',
    }),
  },
  titleField: 'title',
  summaryField: 'description',
  sort: { by: 'order', direction: 'asc' },
  pageSize: 50,
  missingTranslation: MissingTranslation.Fallback,
  seed: [
    { slug: 'saas', publishedAt: '2026-01-01', content: { en: SAAS_PLATFORM } },
    {
      slug: 'mobile',
      publishedAt: '2026-01-02',
      content: {
        en: {
          order: 2,
          navLabel: 'Mobile apps',
          menuTitle: 'Mobile apps',
          menuImage: { asset: 'menu-mobile.webp', alt: 'Mobile apps' },
          title: 'Mobile apps',
          description:
            'User flow and employee performance driven mobile app design for your B2B product. User-centered mobile experience to reach App Store and Google Play top.',
          pillLabel: 'Apps',
          homeTitle: 'Mobile apps',
          homeText:
            'User flow & employee performance driven mobile app design for your B2B product. User-centered and conversion-optimized mobile experience for your product to reach App Store & Google Play top for B2C.',
          homeItems: [
            'Mobile app design',
            'Wireframing',
            'Clickable prototype',
            'Conversion optimization',
            'User testing & data analysis',
          ],
          cardTitle: 'Mobile apps',
          cardText: 'Mobile app design for B2B and SaaS products',
          heroTitle: '*Mobile* app\ndesign agency',
          heroText:
            'User flow and employee performance driven mobile app design for your B2B product. User-centered and conversion-optimized mobile experience for your product to reach App Store and Google Play top for B2C.',
          heroLines: 'growth',
          heroSecondary: 'Explore our work',
          otherTitle: 'Other platforms',
        },
      },
    },
    {
      slug: 'web',
      publishedAt: '2026-01-03',
      content: {
        en: {
          order: 3,
          navLabel: 'Websites',
          menuTitle: 'Websites',
          menuImage: { asset: 'menu-web.webp', alt: 'Websites' },
          title: 'Websites',
          description:
            'Conversion and brand positioning driven web design to help leads and visitors find the fastest way to actions necessary for your business.',
          pillLabel: 'Web',
          homeTitle: 'Websites',
          homeText:
            'Conversion & brand positioning driven web design for your website to help leads & visitors find the fastest way to actions necessary for your business',
          homeItems: [
            'Landing page',
            'Corporate website',
            'Conversion optimization',
            'Marketing website',
            'Sitemap creation',
          ],
          cardTitle: 'Websites',
          cardText: 'Website design for SaaS and tech companies',
          heroTitle: '*Website*\ndesign agency',
          heroText:
            'Conversion and brand positioning driven web design for your website to help leads and visitors find the fastest way to actions necessary for your business.',
          heroLines: 'growth',
          heroSecondary: 'Explore our work',
          otherTitle: 'Other platforms',
        },
      },
    },
  ],
});
