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

import { HERO_LINES, INDUSTRY_ICONS } from '../editorial';
import { SAAS_PLATFORM } from './platforms-seed';

export const platforms = defineCollection({
  id: 'platforms',
  label: 'Platforms',
  itemLabel: 'Platform',
  listPageId: 'platforms',
  itemPath: '/platforms/:slug',
  uiTexts: ['services', 'editorial', 'preview'],
  fields: {
    order: f.number({
      label: 'Order',
      localized: false,
      integer: true,
      min: 1,
      help: 'Position in the menu and in the lists: 1 is first.',
    }),
    navLabel: f.text({
      label: 'Name in the menu',
      required: true,
      max: 40,
      help: 'Short name shown in the menu and in the breadcrumbs, e.g. “SaaS & web apps”.',
    }),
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
    title: f.text({
      label: 'Page name',
      required: true,
      max: 120,
      help: 'Plain name of the page: the admin list and the default SEO title. The big title is “Top: title”.',
    }),
    description: f.textarea({
      label: 'Short description',
      max: 400,
      help: 'Also the default meta description of the page.',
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
    cardTitle: f.text({
      label: 'Card: title',
      max: 60,
      help: 'Title of this platform on the “Other platforms” cards of the other pages, e.g. “Mobile apps”.',
    }),
    cardText: f.textarea({ label: 'Card: text', max: 160, rows: 2 }),

    heroTitle: f.textarea({
      label: 'Top: title',
      max: 120,
      rows: 2,
      help: 'The big title. A new line starts a new row; *stars* make a word italic, e.g. “*SaaS* UI/UX”.',
    }),
    heroText: f.textarea({ label: 'Top: text', max: 500, rows: 4 }),
    heroLines: f.select({
      label: 'Top: line animation',
      options: HERO_LINES,
      localized: false,
      help: 'The animated lines along the bottom of the top block.',
    }),
    heroSecondary: f.text({
      label: 'Top: second button',
      max: 40,
      help: 'Label of the outline button that scrolls to the case studies, e.g. “Explore our work”.',
    }),

    casesTitle: f.text({ label: 'Case studies: title', max: 120 }),
    casesText: f.textarea({ label: 'Case studies: text', max: 300, rows: 3 }),
    cases: f.list({
      label: 'Case studies',
      itemLabelField: 'name',
      max: 8,
      help: 'Rows with a picture. “Case page” links the picture and “View case study” to /cases/<address>; empty: no link. An empty “Result” is not shown.',
      of: {
        image: f.image({ label: 'Picture', localized: false, recommendedSize: '1600×900' }),
        tag: f.text({
          label: 'Line above the name',
          max: 120,
          help: 'E.g. “Order management & CRM for marketing agencies · SaaS · Web”. The number is added automatically.',
        }),
        name: f.text({ label: 'Name', required: true, max: 60 }),
        did: f.textarea({ label: 'What we did', max: 300, rows: 3 }),
        problem: f.textarea({ label: 'Problem solved', max: 300, rows: 3 }),
        result: f.textarea({ label: 'Result', max: 300, rows: 2 }),
        caseSlug: f.text({
          label: 'Case page',
          max: 80,
          localized: false,
          help: 'The end of the case address, e.g. “signal-sigma” for /cases/signal-sigma.',
        }),
      },
    }),

    problemsTitle: f.text({ label: 'Typical problems: title', max: 120 }),
    problems: f.list({
      label: 'Typical problems',
      itemLabelField: 'title',
      max: 6,
      of: {
        title: f.text({ label: 'Title', required: true, max: 60 }),
        text: f.textarea({ label: 'Text', max: 200, rows: 2 }),
      },
    }),

    expertiseTitle: f.text({ label: 'Expertise: title', max: 120 }),
    expertise: f.list({
      label: 'Expertise',
      itemLabelField: 'title',
      max: 8,
      help: 'Numbered rows. With a link the whole row is clickable.',
      of: {
        title: f.text({ label: 'Title', required: true, max: 80 }),
        text: f.textarea({ label: 'Text', max: 240, rows: 2 }),
        link: f.link({ label: 'Link' }),
      },
    }),

    specificsTitle: f.text({ label: 'Specifics: title', max: 120 }),
    specificsText: f.textarea({ label: 'Specifics: text', max: 300, rows: 3 }),
    specifics: f.list({
      label: 'Specifics',
      itemLabelField: 'title',
      max: 6,
      of: {
        title: f.text({ label: 'Title', required: true, max: 60 }),
        text: f.textarea({ label: 'Text', max: 240, rows: 2 }),
      },
    }),

    servicesTitle: f.text({ label: 'Services: title', max: 120 }),
    services: f.list({
      label: 'Services',
      itemLabelField: 'title',
      max: 6,
      help: 'Cards in one row. With a link the card is clickable.',
      of: {
        title: f.text({ label: 'Title', required: true, max: 60 }),
        text: f.textarea({ label: 'Text', max: 120, rows: 2 }),
        link: f.link({ label: 'Link' }),
      },
    }),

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
    industries: f.list({
      label: 'Industries',
      itemLabelField: 'label',
      max: 16,
      help: 'Tiles with an icon. With a link the tile is clickable.',
      of: {
        icon: f.select({ label: 'Icon', options: INDUSTRY_ICONS, localized: false }),
        label: f.text({ label: 'Name', required: true, max: 40 }),
        link: f.link({ label: 'Link' }),
      },
    }),

    reviewsTitle: f.text({ label: 'Reviews: title', max: 120 }),
    reviews: f.list({
      label: 'Reviews',
      itemLabelField: 'name',
      max: 8,
      help: 'One quote at a time. In the quote, *stars* mark the words shown darker.',
      of: {
        quote: f.textarea({ label: 'Quote', required: true, max: 400, rows: 4 }),
        photo: f.image({ label: 'Photo', localized: false, recommendedSize: '88×88' }),
        name: f.text({ label: 'Name', required: true, max: 60 }),
        role: f.text({ label: 'Position', max: 80 }),
        caseName: f.text({ label: 'Case card: name', max: 40 }),
        caseImage: f.image({
          label: 'Case card: picture',
          localized: false,
          recommendedSize: '512×288',
          help: 'Without a picture the case card is not shown.',
        }),
        caseSlug: f.text({
          label: 'Case card: case page',
          max: 80,
          localized: false,
          help: 'The end of the case address; empty: the card scrolls to the case studies.',
        }),
      },
    }),

    faqTitle: f.text({ label: 'FAQ: title', max: 120 }),
    faq: f.list({
      label: 'FAQ',
      itemLabelField: 'question',
      max: 10,
      help: 'The first question is open.',
      of: {
        question: f.text({ label: 'Question', required: true, max: 160 }),
        answer: f.textarea({ label: 'Answer', max: 800, rows: 4 }),
      },
    }),

    ctaTitle: f.text({
      label: 'Let’s talk: title',
      max: 120,
      help: 'E.g. “Discuss your SaaS product directly with a partner”. The facts and photos are in “Studio”.',
    }),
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
