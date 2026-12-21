/**
 * Fields shared by the editorial page templates (platforms, industries, services): the same block
 * has the same fields, keys and help on every template. Each collection picks the blocks it shows.
 * Design: design/templates/*.html (docs/project/TEMPLATES_ANALYSIS.md).
 */
import { f } from '@/core/content/fields';

import { HERO_LINES, INDUSTRY_ICONS } from '../editorial';

/** Name of the page in the admin, the breadcrumbs and the cards of the other pages. */
export function nameFields(examples: { nav: string; card: string; cardBlock: string }) {
  return {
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
      help: `Short name shown in the menu and in the breadcrumbs, e.g. “${examples.nav}”.`,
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
    cardTitle: f.text({
      label: 'Card: title',
      max: 60,
      help: `Title of this page on the “${examples.cardBlock}” cards of the other pages, e.g. “${examples.card}”.`,
    }),
    cardText: f.textarea({ label: 'Card: text', max: 160, rows: 2 }),
  };
}

/** The top block: big title, text, line animation, second button. */
export function heroFields(examples: { title: string; secondary: string }) {
  return {
    heroTitle: f.textarea({
      label: 'Top: title',
      max: 120,
      rows: 2,
      help: `The big title. A new line starts a new row; *stars* make a word italic, e.g. “${examples.title}”.`,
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
      help: `Label of the outline button that scrolls to the case studies, e.g. “${examples.secondary}”.`,
    }),
  };
}

/** Case study rows. */
export function caseFields(tagExample: string) {
  return {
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
          help: `E.g. “${tagExample}”. The number is added automatically.`,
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
  };
}

/** Numbered columns: title and text. */
export function textItems(label: string, max: number) {
  return f.list({
    label,
    itemLabelField: 'title',
    max,
    of: {
      title: f.text({ label: 'Title', required: true, max: 60 }),
      text: f.textarea({ label: 'Text', max: 200, rows: 2 }),
    },
  });
}

/** Numbered rows; with a link the whole row is clickable. */
export function rowItems(label: string) {
  return f.list({
    label,
    itemLabelField: 'title',
    max: 8,
    help: 'Numbered rows. With a link the whole row is clickable.',
    of: {
      title: f.text({ label: 'Title', required: true, max: 80 }),
      text: f.textarea({ label: 'Text', max: 240, rows: 2 }),
      link: f.link({ label: 'Link' }),
    },
  });
}

/** Specifics: an intro on the left, numbered points with optional tags on the right. */
export function specificsFields() {
  return {
    specificsTitle: f.text({ label: 'Specifics: title', max: 120 }),
    specificsText: f.textarea({ label: 'Specifics: text', max: 300, rows: 3 }),
    specifics: f.list({
      label: 'Specifics',
      itemLabelField: 'title',
      max: 6,
      of: {
        title: f.text({ label: 'Title', required: true, max: 60 }),
        text: f.textarea({ label: 'Text', max: 240, rows: 2 }),
        tags: f.textarea({
          label: 'Tags',
          max: 400,
          rows: 4,
          help: 'Small outlined labels under the text, e.g. user roles: one per line.',
        }),
      },
    }),
  };
}

/** Cards in one row; with a link the card is clickable. */
export function cardItems(label: string, max = 6) {
  return f.list({
    label,
    itemLabelField: 'title',
    max,
    help: 'Cards in one row. With a link the card is clickable.',
    of: {
      title: f.text({ label: 'Title', required: true, max: 60 }),
      text: f.textarea({ label: 'Text', max: 120, rows: 2 }),
      link: f.link({ label: 'Link' }),
    },
  });
}

/** Industry tiles with an icon. */
export function industryTiles(label: string) {
  return f.list({
    label,
    itemLabelField: 'label',
    max: 16,
    help: 'Tiles with an icon. With a link the tile is clickable; without one it leads to the industry page with the same icon, if there is one.',
    of: {
      icon: f.select({ label: 'Icon', options: INDUSTRY_ICONS, localized: false }),
      label: f.text({ label: 'Name', required: true, max: 40 }),
      link: f.link({ label: 'Link' }),
    },
  });
}

/** Reviews slider. */
export function reviewFields() {
  return {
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
  };
}

/** Questions and answers. */
export function faqFields() {
  return {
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
  };
}

/** Title of the “Let’s talk” block; its facts and photos are the shared “Studio” section. */
export function ctaTitleField(example: string) {
  return f.text({
    label: 'Let’s talk: title',
    max: 120,
    help: `E.g. “${example}”. The facts and photos are in “Studio”.`,
  });
}
