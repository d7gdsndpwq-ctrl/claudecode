export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function daysBetween(fromISO: string, toISO: string = todayISO()): number {
  const from = new Date(fromISO).getTime();
  const to = new Date(toISO).getTime();
  return Math.round((to - from) / (1000 * 60 * 60 * 24));
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}
