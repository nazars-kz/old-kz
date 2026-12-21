/**
 * SHARED SECTION: "Studio", the parts every editorial page template repeats (platforms, industries,
 * services; design/templates/*.html): the partners under the top block, the facts, note and photos of
 * the "Let's talk" block, and the Clutch badge of the reviews. Edited once, shown on every such page.
 */
import { f } from '@/core/content/fields';
import { defineSharedSection } from '@/core/content/shared-section';

export const studioShared = defineSharedSection({
  id: 'studio',
  label: 'Studio (new page templates)',
  description:
    'Partners, “Let’s talk” facts and photos, and the Clutch badge of the platform, industry and service pages.',
  fields: {
    partnersLabel: f.text({ label: 'Top: partners label', max: 40 }),
    partnersNames: f.text({ label: 'Top: partners names', max: 80 }),
    partnersPhotos: f.list({
      label: 'Top: partners photos',
      max: 3,
      help: 'Small round photos next to the names.',
      of: { photo: f.image({ label: 'Photo', localized: false, recommendedSize: '88×88' }) },
    }),
    clutchTitle: f.text({ label: 'Reviews: Clutch title', max: 60 }),
    clutchRating: f.text({ label: 'Reviews: rating', max: 6, help: 'E.g. “5.0”.' }),
    clutchReviews: f.text({ label: 'Reviews: after the rating', max: 60 }),
    clutchLink: f.link({ label: 'Reviews: Clutch profile' }),
    ctaFacts: f.list({
      label: 'Let’s talk: facts',
      of: f.text({ max: 120 }),
      max: 5,
    }),
    ctaNote: f.text({ label: 'Let’s talk: note next to the button', max: 80 }),
    people: f.list({
      label: 'Let’s talk: partners',
      itemLabelField: 'name',
      max: 3,
      of: {
        photo: f.image({ label: 'Photo', localized: false, recommendedSize: '642×776' }),
        name: f.text({ label: 'Name', required: true, max: 60 }),
        role: f.text({ label: 'Role', max: 60 }),
      },
    }),
  },
  seed: {
    en: {
      partnersLabel: 'Led by the partners',
      partnersNames: 'Vlad Kyrieiev & Nick Zhurenko',
      partnersPhotos: [
        { photo: { asset: 'ed-avatar-vlad.webp', alt: 'Vlad Kyrieiev' } },
        { photo: { asset: 'ed-avatar-nick.webp', alt: 'Nick Zhurenko' } },
      ],
      clutchTitle: 'Top UX Company 2023–2026',
      clutchRating: '5.0',
      clutchReviews: 'rating from 59 reviews',
      clutchLink: { label: 'Clutch', href: 'https://clutch.co/profile/kz-design', external: true },
      ctaFacts: [
        'Partners stay directly involved',
        '12+ years solving complex UX problems',
        'Previously Head of Design at a US-based ERP product company',
      ],
      ctaNote: 'We’ll get back to you within 24 hours.',
      people: [
        {
          photo: { asset: 'ed-partner-vlad.webp', alt: 'Vlad Kyrieiev' },
          name: 'Vlad Kyrieiev',
          role: 'Founder, CX Architect',
        },
        {
          photo: { asset: 'ed-partner-nick.webp', alt: 'Nick Zhurenko' },
          name: 'Nick Zhurenko',
          role: 'Founder, Head of Design',
        },
      ],
    },
  },
});
