/**
 * Industries list page (/industries): every published industry as a tile, then "Let's talk".
 * Built from the blocks of the industry template (design/templates/healthcare.html).
 */
import { getTranslations } from 'next-intl/server';

import type { CollectionListViewProps } from '@/core/collections/list-route';

import { EditorialRoot } from '../editorial/motion';
import { EdAnchor } from '../editorial/parts';
import { EditorialCta, EditorialListIntro, EditorialTiles } from '../editorial/sections';
import { pagePath } from '../navigation';
import { editorialFontVariables } from '../theme/fonts';

export async function IndustriesView({
  content,
  list,
}: CollectionListViewProps<'industries', 'industries'>) {
  const t = await getTranslations('editorial');
  const { intro, labels, studio } = content;
  const listPath = pagePath('industries');
  return (
    <EditorialRoot className={editorialFontVariables}>
      <EditorialListIntro label={intro.label} title={intro.title} text={intro.text} />
      <EditorialTiles
        id={EdAnchor.industries}
        label=""
        title=""
        items={list.items.map((item) => ({
          icon: item.content.icon,
          label: item.content.cardTitle || item.content.navLabel || item.content.title,
          link: { label: item.content.title, href: `${listPath}/${item.slug}`, external: false },
        }))}
      />
      <EditorialCta
        label={labels.cta}
        title={intro.ctaTitle}
        facts={studio.ctaFacts}
        contact={{ href: pagePath('contact-us'), label: t('discuss') }}
        note={studio.ctaNote}
        people={studio.people}
        last
      />
    </EditorialRoot>
  );
}
