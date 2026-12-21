/**
 * Platforms list page (/platforms): every published platform as a card, then "Let's talk".
 * Built from the blocks of the platform template (design/templates/saas.html).
 */
import { getTranslations } from 'next-intl/server';

import type { CollectionListViewProps } from '@/core/collections/list-route';

import { EditorialRoot } from '../editorial/motion';
import { EdAnchor, Label } from '../editorial/parts';
import { EditorialCards, EditorialCta } from '../editorial/sections';
import { pagePath } from '../navigation';
import { editorialFontVariables } from '../theme/fonts';

export async function PlatformsView({
  content,
  list,
}: CollectionListViewProps<'platforms', 'platforms'>) {
  const t = await getTranslations('editorial');
  const { intro, labels, studio } = content;
  const listPath = pagePath('platforms');
  return (
    <EditorialRoot className={editorialFontVariables}>
      <section className="ed-sec" aria-labelledby="ed-list-title">
        <div className="ed-list">
          <Label>{intro.label}</Label>
          <h1 id="ed-list-title" className="ed-h1">
            {intro.title}
          </h1>
          {intro.text ? <p className="ed-lead ed-list__lead">{intro.text}</p> : null}
        </div>
      </section>
      <EditorialCards
        id={EdAnchor.other}
        label=""
        title=""
        items={list.items.map((item) => ({
          title: item.content.cardTitle || item.content.navLabel || item.content.title,
          text: item.content.cardText,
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
      />
    </EditorialRoot>
  );
}
