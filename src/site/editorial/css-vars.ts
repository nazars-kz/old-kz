import type { CSSProperties } from 'react';

/** Custom properties for the stylesheet (stagger delays, counts, positions); no visual values. */
export const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties;
