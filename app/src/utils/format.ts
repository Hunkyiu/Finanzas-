export function formatMoney(amount: number, oculto: boolean, force = false): string {
  if (oculto && !force) return '$••••';
  const neg = amount < 0;
  const value = Math.abs(amount);
  const digits = value.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (neg ? '−$' : '$') + digits;
}

function stripDot(s: string): string {
  return s.replace(/\.$/, '');
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** "Hoy" / "Ayer" / "12 ago" relative to now. */
export function dayLabel(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (isSameDay(d, now)) return 'Hoy';
  if (isSameDay(d, yesterday)) return 'Ayer';
  return stripDot(d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }));
}

/** { weekday: "vie", day: "15" } used for the movimientos timeline rail. */
export function dayHeading(iso: string): { weekday: string; day: string } {
  const d = new Date(iso);
  const weekday = stripDot(d.toLocaleDateString('es-MX', { weekday: 'short' })).toLowerCase();
  return { weekday, day: String(d.getDate()) };
}

export function monthKicker(iso: string = new Date().toISOString()): string {
  const d = new Date(iso);
  const month = d.toLocaleDateString('es-MX', { month: 'long' });
  return `${month} ${d.getFullYear()}`.toUpperCase();
}
