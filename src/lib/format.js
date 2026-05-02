// ─────────────────────────────────────────────────────────────
// Locale-aware formatters for BigUp admin (FR default).
// Caravaggio's brief: XOF is space-grouped, no decimals (BCEAO).
// Dates DD/MM/YYYY for FR.
// ─────────────────────────────────────────────────────────────

export function formatXOF(amount) {
  const n = Math.round(Number(amount) || 0);
  // Space-grouped thousands (French convention / BCEAO)
  return `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} XOF`;
}

export function formatNumber(n, locale = 'fr-FR') {
  return new Intl.NumberFormat(locale).format(n ?? 0);
}

export function formatPercent(n, decimals = 1) {
  const v = Number(n) || 0;
  return `${v.toFixed(decimals)}%`;
}

export function formatDate(date, locale = 'fr-FR') {
  if (!date) return '—';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatRelative(date, locale = 'fr-FR') {
  if (!date) return '—';
  const d = typeof date === 'string' ? new Date(date) : date;
  const diff = (Date.now() - d.getTime()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  if (diff < 60) return rtf.format(-Math.round(diff), 'second');
  if (diff < 3600) return rtf.format(-Math.round(diff / 60), 'minute');
  if (diff < 86400) return rtf.format(-Math.round(diff / 3600), 'hour');
  if (diff < 604800) return rtf.format(-Math.round(diff / 86400), 'day');
  return formatDate(d, locale);
}

export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}
