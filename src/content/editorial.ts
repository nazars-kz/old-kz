/**
 * Options shared by the editorial page templates (platforms, industries, services):
 * design/templates/*.html. The site renders each value (src/site/editorial/).
 */

/** The animated lines of the top block (src/site/editorial/hero-lines.tsx). */
export const HERO_LINES = [
  { value: 'growth', label: 'Growth: data lines, the orange one rises' },
  { value: 'pulse', label: 'Pulse: a heartbeat runs along the orange line' },
  { value: 'tangle', label: 'Order: tangled on the left, combed on the right' },
] as const;

export type HeroLines = (typeof HERO_LINES)[number]['value'];

/** Icons of the Industries tiles (src/site/editorial/industry-icons.tsx). */
export const INDUSTRY_ICONS = [
  { value: 'healthcare', label: 'Heart (Healthcare)' },
  { value: 'logistics', label: 'Boxes (Logistics)' },
  { value: 'fintech', label: 'Chart (Fintech)' },
  { value: 'hr', label: 'People (HR)' },
  { value: 'ai', label: 'Chip (AI)' },
  { value: 'energy', label: 'Lightning (Energy)' },
  { value: 'sales', label: 'Coins (Sales)' },
  { value: 'proptech', label: 'House (Proptech)' },
  { value: 'social', label: 'Globe (Social media)' },
  { value: 'marketing', label: 'Note (Marketing)' },
  { value: 'retail', label: 'Bag (Retail)' },
  { value: 'web3', label: 'Cube (Web3)' },
] as const;

export type IndustryIcon = (typeof INDUSTRY_ICONS)[number]['value'];
