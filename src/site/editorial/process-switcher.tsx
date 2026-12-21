'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import { cx } from '../components/ui/cn';
import { cssVars } from './css-vars';
import { ordinal } from './format';

export interface ProcessStage {
  name: string;
  text: string;
  steps: ReadonlyArray<{ title: string; text: string }>;
}

/** Delay of the stage cards after the block starts to rise (ms), and between the cards. */
const CARDS_DELAY = 250;
const CARD_STEP = 90;

/**
 * The process block: the intro and the stage cards on the left, the line of steps on the right.
 * The chosen stage swaps its own first steps on the line; the common steps (`rest`) stay.
 * The cards are a radio group (arrows move and choose, as in the design).
 */
export function ProcessSwitcher({
  intro,
  question,
  groupLabel,
  stages,
  divider,
  rest,
}: {
  intro: ReactNode;
  question: string;
  groupLabel: string;
  stages: readonly ProcessStage[];
  divider: string;
  rest: ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const [changed, setChanged] = useState(false);
  const cards = useRef<Array<HTMLButtonElement | null>>([]);
  const stage = stages[current] ?? stages[0];

  const choose = (index: number, focus = false) => {
    setCurrent(index);
    setChanged(true);
    if (focus) cards.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    choose((index + step + stages.length) % stages.length, true);
  };

  return (
    <div className="ed-split2">
      <div className="ed-lead-col ed-proc__l">
        {intro}
        {stages.length > 1 ? (
          <>
            <p className="ed-proc__q" data-rv="" style={cssVars({ '--d': 200 })}>
              {question}
            </p>
            <div className="ed-proc__cards" role="radiogroup" aria-label={groupLabel || question}>
              {stages.map((item, index) => (
                <button
                  key={index}
                  ref={(element) => {
                    cards.current[index] = element;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={index === current}
                  tabIndex={index === current ? 0 : -1}
                  className="ed-proc__card"
                  data-rv=""
                  style={cssVars({ '--d': CARDS_DELAY + index * CARD_STEP })}
                  onClick={() => choose(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  <span className="ed-proc__dot" aria-hidden="true" />
                  <b>{item.name}</b>
                  {item.text ? <span>{item.text}</span> : null}
                </button>
              ))}
            </div>
          </>
        ) : null}
      </div>
      <div className="ed-proc__line" data-rv="" style={cssVars({ '--d': 150 })}>
        {stage && stage.steps.length > 0 ? (
          <ol key={current} className={cx('ed-proc__set', changed && 'is-new')} aria-live="polite">
            {stage.steps.map((step, index) => (
              <li key={index} className="ed-step">
                <i aria-hidden="true" />
                <span className="ed-mono">{ordinal(index)}</span>
                <h3>{step.title}</h3>
                {step.text ? <p>{step.text}</p> : null}
              </li>
            ))}
          </ol>
        ) : null}
        {divider ? (
          <p className="ed-proc__sep" aria-hidden="true">
            <span>{divider}</span>
          </p>
        ) : null}
        {rest}
      </div>
    </div>
  );
}
