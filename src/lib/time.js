export const DAYS = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];

export const DAY_LABELS = {
  ma: 'Maandag',
  di: 'Dinsdag',
  wo: 'Woensdag',
  do: 'Donderdag',
  vr: 'Vrijdag',
  za: 'Zaterdag',
  zo: 'Zondag'
};

export const DAY_LABELS_SHORT = {
  ma: 'Ma',
  di: 'Di',
  wo: 'Wo',
  do: 'Do',
  vr: 'Vr',
  za: 'Za',
  zo: 'Zo'
};

// JS getDay(): 0 = zondag ... 6 = zaterdag. Wij gebruiken ma-zo volgorde.
const JS_DAY_TO_KEY = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];

export function dayKeyFromDate(date) {
  return JS_DAY_TO_KEY[date.getDay()];
}

export function nextDayKey(dayKey, offset = 1) {
  const idx = JS_DAY_TO_KEY.indexOf(dayKey);
  return JS_DAY_TO_KEY[(idx + offset) % 7];
}

export function toMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function formatDuration(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}u`;
  return `${h}u${String(m).padStart(2, '0')}`;
}

export function formatClock(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}:${String(m).padStart(2, '0')}`;
}

export function dateKey(date) {
  // YYYY-MM-DD, voor uitzonderingen
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
