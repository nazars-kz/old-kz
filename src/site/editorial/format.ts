/** "01", "02"… for the numbered items of the editorial pages. */
export function ordinal(index: number): string {
  return String(index + 1).padStart(2, '0');
}
