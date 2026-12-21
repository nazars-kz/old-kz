/**
 * Sections of the editorial page templates (platforms, industries, services). Each takes plain
 * values, so every template builds its page from the same blocks.
 */
import Image from 'next/image';
import { Fragment, type ReactNode } from 'react';

import type { ResolvedImage } from '@/core/content/define';
import type { LinkValue } from '@/core/content/fields';
import type {
  HeroLines as HeroLinesKind,
  IndustryIcon as IndustryIconKey,
} from '@/content/editorial';

import { SiteImage } from '../components/ui/site-image';
import { cssVars } from './css-vars';
import { HeroLines } from './hero-lines';
import { IndustryIcon } from './industry-icons';
import {
  Arrow,
  EdAnchor,
  EdButton,
  EdLink,
  EdSection,
  EdTextLink,
  Emphasis,
  Label,
  ordinal,
  reveal,
  SectionHead,
  staggered,
} from './parts';
import { ProcessSwitcher, type ProcessStage } from './process-switcher';
import { ReviewSlider, type SliderLabels, type SliderReview } from './review-slider';
import { SplitTitle } from './split-title';

/** Where the "Discuss your project" buttons go without JavaScript (they open the contact panel). */
export interface Contact {
  href: string;
  label: string;
}

const hasLink = (link: LinkValue | null | undefined): link is LinkValue => Boolean(link?.href);

// ── Top ──────────────────────────────────────────────────────────────────────────────

/** Delays of the top block entrance (ms), in the order of the design. */
const HERO_T = { crumb: 200, line: 350, lineStep: 120, lead: 900, act: 1100, partners: 1250 };

export function EditorialHero({
  crumbs,
  title,
  text,
  contact,
  secondary,
  partners,
  lines,
  crumbLabel,
}: {
  crumbs: ReadonlyArray<{ label: string; href?: string }>;
  title: string;
  text: string;
  contact: Contact;
  secondary: string;
  partners: { label: string; names: string; photos: ReadonlyArray<ResolvedImage | null> };
  lines: HeroLinesKind;
  crumbLabel: string;
}) {
  const rows = title.split('\n').filter(Boolean);
  const photos = partners.photos.filter((photo) => photo !== null);
  return (
    <section className="ed-hero" aria-labelledby="ed-hero-title">
      <div className="ed-hero__top">
        <nav
          className="ed-crumb ed-h-rv"
          aria-label={crumbLabel}
          style={cssVars({ '--t': HERO_T.crumb })}
        >
          <ol>
            {crumbs.map((crumb, index) => (
              <li key={index}>
                {crumb.href ? (
                  <EdLink href={crumb.href}>{crumb.label}</EdLink>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 id="ed-hero-title" className="ed-h1 ed-hero__h1">
          {rows.map((row, index) => (
            <Fragment key={index}>
              {index > 0 ? ' ' : null}
              <span className="ed-mask">
                <span style={cssVars({ '--t': HERO_T.line + index * HERO_T.lineStep })}>
                  <Emphasis text={row} />
                </span>
              </span>
            </Fragment>
          ))}
        </h1>
        {text ? (
          <p className="ed-lead ed-hero__lead ed-h-rv" style={cssVars({ '--t': HERO_T.lead })}>
            {text}
          </p>
        ) : null}
        <div className="ed-hero__act ed-h-rv" style={cssVars({ '--t': HERO_T.act })}>
          <EdButton href={contact.href} drawer>
            {contact.label}
          </EdButton>
          {secondary ? (
            <EdButton href={`#${EdAnchor.cases}`} line>
              {secondary}
            </EdButton>
          ) : null}
        </div>
        {partners.names ? (
          <EdLink
            href={contact.href}
            drawer
            className="ed-hero__pt ed-h-rv"
            style={cssVars({ '--t': HERO_T.partners })}
          >
            {photos.length > 0 ? (
              <span className="ed-avs">
                {photos.map((photo) => (
                  <Image
                    key={photo.id}
                    src={photo.src}
                    alt=""
                    width={40}
                    height={40}
                    sizes="40px"
                  />
                ))}
              </span>
            ) : null}
            <span className="ed-hero__pt-t">
              <span className="ed-mono">{partners.label}</span>
              <b>{partners.names}</b>
            </span>
          </EdLink>
        ) : null}
      </div>
      <HeroLines kind={lines} />
    </section>
  );
}

/** Top of a list page (/platforms, /industries): label, title, lead. */
export function EditorialListIntro({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <section className="ed-sec" aria-labelledby="ed-list-title">
      <div className="ed-list">
        <Label>{label}</Label>
        <h1 id="ed-list-title" className="ed-h1">
          {title}
        </h1>
        {text ? <p className="ed-lead ed-list__lead">{text}</p> : null}
      </div>
    </section>
  );
}

// ── Case studies ─────────────────────────────────────────────────────────────────────

export interface CaseRow {
  image: ResolvedImage | null;
  tag: string;
  name: string;
  facts: ReadonlyArray<{ term: string; text: string }>;
  /** Case study page; null: no link. */
  href: string | null;
  viewLabel: string;
  linkLabel: string;
}

export function EditorialCases({
  label,
  title,
  text,
  all,
  rows,
}: {
  label: string;
  title: string;
  text: string;
  all: { label: string; href: string } | null;
  rows: readonly CaseRow[];
}) {
  if (rows.length === 0) return null;
  return (
    <EdSection id={EdAnchor.cases}>
      <SectionHead
        label={label}
        title={title}
        aside={
          text || all ? (
            <>
              {text ? <p className="ed-body">{text}</p> : null}
              {all ? <EdTextLink href={all.href}>{all.label}</EdTextLink> : null}
            </>
          ) : undefined
        }
      />
      <ol className="ed-cases">
        {rows.map((row, index) => {
          const media = <SiteImage image={row.image} sizes="(max-width: 1100px) 100vw, 58vw" />;
          return (
            <li key={index} className="ed-case" {...reveal()}>
              {row.href ? (
                <EdLink href={row.href} className="ed-case__media ed-clip" label={row.linkLabel}>
                  {media}
                </EdLink>
              ) : (
                <div className="ed-case__media ed-clip">{media}</div>
              )}
              <div className="ed-case__body">
                <p className="ed-mono">{[ordinal(index), row.tag].filter(Boolean).join(' · ')}</p>
                <h3 className="ed-case__name">{row.name}</h3>
                <dl className="ed-case__facts">
                  {row.facts.map((fact) => (
                    <div key={fact.term}>
                      <dt>{fact.term}</dt>
                      <dd>{fact.text}</dd>
                    </div>
                  ))}
                </dl>
                {row.href ? <EdTextLink href={row.href}>{row.viewLabel}</EdTextLink> : null}
              </div>
            </li>
          );
        })}
      </ol>
    </EdSection>
  );
}

// ── Numbered columns, rows, specifics ────────────────────────────────────────────────

export interface TextItem {
  title: string;
  text: string;
}

export interface LinkItem extends TextItem {
  link?: LinkValue | null;
}

export interface TileItem {
  icon: IndustryIconKey | null;
  label: string;
  link?: LinkValue | null;
}

/** Equal numbered columns (typical problems). */
export function EditorialColumns({
  id,
  label,
  title,
  items,
}: {
  id: string;
  label: string;
  title: string;
  items: readonly TextItem[];
}) {
  if (items.length === 0) return null;
  return (
    <EdSection id={id}>
      <SectionHead label={label} title={title} />
      <ol className="ed-cols" style={cssVars({ '--ed-cols': items.length })}>
        {items.map((item, index) => (
          <li key={index} className="ed-col" {...staggered(index, 150)}>
            <span className="ed-mono">{ordinal(index)}</span>
            <h3>{item.title}</h3>
            {item.text ? <p>{item.text}</p> : null}
          </li>
        ))}
      </ol>
    </EdSection>
  );
}

/** Wraps a whole row or card in its link when it has one. */
async function Linked({
  link,
  className,
  children,
}: {
  link: LinkValue | null | undefined;
  className?: string;
  children: ReactNode;
}) {
  if (!hasLink(link)) return <div className={className}>{children}</div>;
  return (
    <EdLink href={link.href} external={link.external} className={className}>
      {children}
    </EdLink>
  );
}

/** Numbered index rows (expertise); with a link the whole row is clickable. */
export function EditorialRows({
  id,
  label,
  title,
  items,
}: {
  id: string;
  label: string;
  title: string;
  items: readonly LinkItem[];
}) {
  if (items.length === 0) return null;
  return (
    <EdSection id={id}>
      <SectionHead label={label} title={title} gap="lg" />
      <ul className="ed-rows">
        {items.map((item, index) => (
          <li key={index} className="ed-row" {...staggered(index, 150)}>
            <Linked link={item.link}>
              <span className="ed-mono">{ordinal(index)}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {hasLink(item.link) ? <Arrow thin /> : null}
            </Linked>
          </li>
        ))}
      </ul>
    </EdSection>
  );
}

/** Intro on the left, numbered points with optional tags on the right (specifics). */
export function EditorialSpecifics({
  id,
  label,
  title,
  text,
  items,
}: {
  id: string;
  label: string;
  title: string;
  text: string;
  items: ReadonlyArray<TextItem & { tags?: readonly string[] }>;
}) {
  if (items.length === 0) return null;
  return (
    <EdSection id={id}>
      <div className="ed-split2">
        <div className="ed-lead-col">
          <Label>{label}</Label>
          <SplitTitle text={title} />
          {text ? (
            <p className="ed-body" {...reveal(200)}>
              {text}
            </p>
          ) : null}
        </div>
        <div className="ed-spec">
          {items.map((item, index) => (
            <div key={index} className="ed-spec__c" {...reveal(index * 120)}>
              <span className="ed-mono">{ordinal(index)}</span>
              <h3>{item.title}</h3>
              {item.text ? <p>{item.text}</p> : null}
              {item.tags && item.tags.length > 0 ? (
                <ul className="ed-tags">
                  {item.tags.map((tag, tagIndex) => (
                    <li key={tagIndex}>{tag}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </EdSection>
  );
}

/** Cards in one row (services, other platforms); with a link the card is clickable. */
export function EditorialCards({
  id,
  label,
  title,
  items,
  last = false,
}: {
  id: string;
  label: string;
  title: string;
  items: readonly LinkItem[];
  last?: boolean;
}) {
  if (items.length === 0) return null;
  return (
    <EdSection id={id} last={last}>
      {title ? <SectionHead label={label} title={title} gap="md" /> : null}
      <CardList items={items} />
    </EdSection>
  );
}

function CardList({ items }: { items: readonly LinkItem[] }) {
  return (
    <ul className="ed-cards" style={cssVars({ '--ed-cards': items.length })}>
      {items.map((item, index) => (
        <li key={index} {...staggered(index, 100)}>
          <Linked link={item.link} className="ed-card">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            {hasLink(item.link) ? <Arrow thin /> : null}
          </Linked>
        </li>
      ))}
    </ul>
  );
}

// ── Process ──────────────────────────────────────────────────────────────────────────

export function EditorialProcess({
  label,
  title,
  text,
  question,
  stages,
  divider,
  steps,
}: {
  label: string;
  title: string;
  text: string;
  question: string;
  stages: readonly ProcessStage[];
  divider: string;
  steps: readonly TextItem[];
}) {
  if (stages.length === 0 && steps.length === 0) return null;
  const first = stages.reduce((most, stage) => Math.max(most, stage.steps.length), 0);
  return (
    <EdSection id={EdAnchor.process} className="ed-flow">
      <ProcessSwitcher
        intro={
          <>
            <Label>{label}</Label>
            <SplitTitle text={title} />
            {text ? (
              <p className="ed-body" {...reveal(150)}>
                {text}
              </p>
            ) : null}
          </>
        }
        question={question}
        groupLabel={question}
        stages={stages}
        divider={divider}
        rest={
          steps.length > 0 ? (
            <ol className="ed-proc__rest" start={first + 1}>
              {steps.map((step, index) => (
                <li key={index} className="ed-step">
                  <i aria-hidden="true" />
                  <span className="ed-mono">{ordinal(first + index)}</span>
                  <h3>{step.title}</h3>
                  {step.text ? <p>{step.text}</p> : null}
                </li>
              ))}
            </ol>
          ) : null
        }
      />
    </EdSection>
  );
}

// ── Industries ───────────────────────────────────────────────────────────────────────

export function EditorialTiles({
  id,
  label,
  title,
  items,
}: {
  id: string;
  label: string;
  title: string;
  items: readonly TileItem[];
}) {
  if (items.length === 0) return null;
  return (
    <EdSection id={id}>
      <SectionHead label={label} title={title} gap="md" />
      <TileList items={items} />
    </EdSection>
  );
}

function TileList({ items }: { items: readonly TileItem[] }) {
  return (
    <ul className="ed-tiles">
      {items.map((item, index) => (
        <li key={index} {...staggered(index, 100)}>
          <Linked link={item.link} className="ed-tile">
            <IndustryIcon icon={item.icon} />
            <span>{item.label}</span>
            {hasLink(item.link) ? <Arrow thin /> : null}
          </Linked>
        </li>
      ))}
    </ul>
  );
}

// ── Explore ──────────────────────────────────────────────────────────────────────────

export type ExploreGroup =
  | { label: string; kind: 'cards'; items: readonly LinkItem[] }
  | { label: string; kind: 'tiles'; items: readonly TileItem[] };

/** The last block of an industry page: labelled groups of cards and tiles. */
export function EditorialExplore({
  label,
  title,
  groups,
}: {
  label: string;
  title: string;
  groups: readonly ExploreGroup[];
}) {
  const shown = groups.filter((group) => group.items.length > 0);
  if (shown.length === 0) return null;
  return (
    <EdSection id={EdAnchor.explore} last>
      <SectionHead label={label} title={title} gap="md" />
      {shown.map((group, index) => (
        <div key={index} className="ed-ex__grp">
          {group.label ? (
            <p className="ed-ex__k" {...reveal()}>
              {group.label}
            </p>
          ) : null}
          {group.kind === 'cards' ? (
            <CardList items={group.items} />
          ) : (
            <TileList items={group.items} />
          )}
        </div>
      ))}
    </EdSection>
  );
}

// ── Reviews ──────────────────────────────────────────────────────────────────────────

export function EditorialReviews({
  label,
  title,
  clutch,
  reviews,
  labels,
}: {
  label: string;
  title: string;
  clutch: {
    title: string;
    rating: string;
    reviews: string;
    link: LinkValue | null;
    logoAlt: string;
  };
  reviews: readonly SliderReview[];
  labels: SliderLabels;
}) {
  if (reviews.length === 0) return null;
  const badge = (
    <>
      <span className="ed-clutch__l1">
        <Image src={CLUTCH_LOGO} alt={clutch.logoAlt} width={64} height={18} unoptimized />
        {clutch.title}
      </span>
      <span className="ed-clutch__l2">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5l2.9 6.2 6.7.8-4.9 4.6 1.3 6.7L12 17.5 6 20.8l1.3-6.7L2.4 9.5l6.7-.8z" />
        </svg>
        <b>{clutch.rating}</b> {clutch.reviews}
      </span>
    </>
  );
  return (
    <EdSection id={EdAnchor.reviews} className="ed-rev">
      <div className="ed-rev__top">
        <div className="ed-rev__lead">
          <Label>{label}</Label>
          <SplitTitle text={title} />
        </div>
        {clutch.title ? (
          hasLink(clutch.link) ? (
            <EdLink
              href={clutch.link.href}
              external={clutch.link.external}
              className="ed-clutch"
              {...reveal(200)}
            >
              {badge}
            </EdLink>
          ) : (
            <p className="ed-clutch" {...reveal(200)}>
              {badge}
            </p>
          )
        ) : null}
      </div>
      <div {...reveal(150)}>
        <ReviewSlider reviews={reviews} labels={labels} />
      </div>
    </EdSection>
  );
}

/** The Clutch logo of the site (public/brand). */
const CLUTCH_LOGO = '/brand/clutch-logo.svg';

// ── FAQ ──────────────────────────────────────────────────────────────────────────────

export function EditorialFaq({
  label,
  title,
  ask,
  items,
}: {
  label: string;
  title: string;
  ask: Contact;
  items: ReadonlyArray<{ question: string; answer: string }>;
}) {
  if (items.length === 0) return null;
  return (
    <EdSection id={EdAnchor.faq}>
      <div className="ed-split2">
        <div className="ed-lead-col">
          <Label>{label}</Label>
          <SplitTitle text={title} />
          <div {...reveal(200)}>
            <EdTextLink href={ask.href} drawer>
              {ask.label}
            </EdTextLink>
          </div>
        </div>
        <div className="ed-faq">
          {items.map((item, index) => (
            <details key={index} className="ed-qa" open={index === 0} {...staggered(index, 150)}>
              <summary>
                <span className="ed-mono">{ordinal(index)}</span>
                <h3>{item.question}</h3>
                <i aria-hidden="true" />
              </summary>
              <div className="ed-qa__a">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </EdSection>
  );
}

// ── Let's talk ───────────────────────────────────────────────────────────────────────

export function EditorialCta({
  label,
  title,
  facts,
  contact,
  note,
  people,
  last = false,
}: {
  label: string;
  title: string;
  facts: readonly string[];
  contact: Contact;
  note: string;
  people: ReadonlyArray<{ photo: ResolvedImage | null; name: string; role: string }>;
  /** The last block of the page: keeps the bottom space before the footer. */
  last?: boolean;
}) {
  if (!title) return null;
  return (
    <EdSection id={EdAnchor.cta} last={last}>
      <div className="ed-cta">
        <div className="ed-cta__txt">
          <Label>{label}</Label>
          <SplitTitle text={title} />
          {facts.length > 0 ? (
            <ul className="ed-cta__facts">
              {facts.map((fact, index) => (
                <li key={index} {...staggered(index, 200)}>
                  {fact}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="ed-cta__act" {...reveal(320)}>
            <EdButton href={contact.href} drawer>
              {contact.label}
            </EdButton>
            {note ? <span className="ed-cta__note">{note}</span> : null}
          </div>
        </div>
        {people.length > 0 ? (
          <div className="ed-cta__ppl">
            {people.map((person, index) => (
              <figure key={index} className="ed-cta__p" {...reveal(index ? 150 : 0)}>
                <div
                  className="ed-cta__ph ed-clip"
                  style={index ? cssVars({ '--d': 150 }) : undefined}
                >
                  <SiteImage image={person.photo} sizes="(max-width: 1100px) 50vw, 20vw" />
                </div>
                <figcaption>
                  <b>{person.name}</b>
                  {person.role ? <span className="ed-mono">{person.role}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </EdSection>
  );
}
