/** "2026-01" -> Date (first of the month, noon to avoid timezone drift). */
export function monthToDate(month: string) {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, 1, 12));
}

export const MONTH_YEAR = { month: "short", year: "numeric" } as const;

