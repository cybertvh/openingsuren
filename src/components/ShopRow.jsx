import { useState } from 'react';
import { getShopStatus, isClosingSoon } from '../lib/status';
import { formatDuration, formatClock } from '../lib/time';

function ShopIcon({ shop }) {
  const [imgError, setImgError] = useState(false);
  const letter = (shop.name || '?')[0].toUpperCase();

  const avatar = (
    <span className="w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center text-[10px] font-semibold text-white shrink-0">
      {letter}
    </span>
  );

  if (!shop.url || imgError) return avatar;

  let domain;
  try { domain = new URL(shop.url).hostname; } catch { return avatar; }

  return (
    <img
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
      alt=""
      className="w-5 h-5 rounded-sm shrink-0 object-contain"
      onError={() => setImgError(true)}
    />
  );
}

function describeStatus(shop, now) {
  const status = getShopStatus(shop, now);

  if (status.open) {
    const closingSoon = isClosingSoon(status);
    return {
      status,
      label: closingSoon
        ? `Sluit om ${formatClock(status.closesAt)}`
        : `Open tot ${formatClock(status.closesAt)}`,
      detail: `Nog ${formatDuration(status.remainingMin)}`
    };
  }

  const label = status.onVacation ? 'Met verlof' : 'Gesloten';

  if (status.opensAt === null) {
    return { status, label, detail: 'Geen openingsuren ingesteld' };
  }

  if (status.dayOffset === 0) {
    return { status, label, detail: `Opent om ${formatClock(status.opensAt)}` };
  }

  if (status.dayOffset === 1) {
    return { status, label, detail: `Opent morgen om ${formatClock(status.opensAt)}` };
  }

  const dayLabel = status.opensOnDate
    ? new Intl.DateTimeFormat('nl-BE', { weekday: 'long' }).format(status.opensOnDate)
    : '';

  return { status, label, detail: `Opent ${dayLabel} om ${formatClock(status.opensAt)}` };
}

export default function ShopRow({ shop, now, onEdit }) {
  const { status, label, detail } = describeStatus(shop, now);
  const closingSoon = isClosingSoon(status);

  const barColor = status.open
    ? (closingSoon ? 'bg-amber-500' : 'bg-open-mid')
    : status.onVacation ? 'bg-vacation/40'
    : 'bg-closed/40';

  const badgeClasses = status.open
    ? (closingSoon ? 'bg-closing-light text-closing' : 'bg-open-light text-open')
    : status.onVacation ? 'bg-vacation-light text-vacation'
    : 'bg-closed-light text-closed';

  return (
    <button
      onClick={() => onEdit(shop)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border text-left transition-colors
        ${status.open ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-200'}
        hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-open-mid/40`}
    >
      <span className={`w-1 self-stretch rounded-full ${barColor}`} aria-hidden="true" />

      <span className="flex-1 min-w-0">
        <span className="flex items-center gap-1.5 min-w-0">
          <ShopIcon shop={shop} />
          <span className="text-[15px] font-medium text-gray-900 truncate">
            {shop.name || 'Naamloze winkel'}
          </span>
        </span>
        <span className="block text-[13px] text-gray-500 mt-0.5">
          {detail}
        </span>
        {status.open && (
          <span className="block mt-1.5 h-1 bg-gray-100 rounded-full overflow-hidden">
            <span
              className={`block h-full rounded-full ${status.remainingMin < 15 ? 'bg-red-500' : status.remainingMin < 30 ? 'bg-amber-500' : 'bg-open-mid'}`}
              style={{ width: `${(status.remainingMin / status.totalMin) * 100}%` }}
            />
          </span>
        )}
      </span>

      <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-md ${badgeClasses}`}>
        {label}
      </span>
    </button>
  );
}
