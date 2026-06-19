import { useState, useEffect, useMemo } from 'react';
import ShopRow from './ShopRow';
import { getShopStatus } from '../lib/status';

export default function Overview({ shops, onEditShop, onAddShop }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  const sortedShops = useMemo(() => {
    return [...shops].sort((a, b) => {
      const sa = getShopStatus(a, now);
      const sb = getShopStatus(b, now);
      if (sa.open && !sb.open) return -1;
      if (!sa.open && sb.open) return 1;
      if (sa.open && sb.open) return sa.remainingMin - sb.remainingMin;
      return (a.name || '').localeCompare(b.name || '');
    });
  }, [shops, now]);

  const openCount = useMemo(
    () => shops.filter(s => getShopStatus(s, now).open).length,
    [shops, now]
  );

  return (
    <div className="max-w-xl mx-auto px-4 pt-6 pb-24">
      <header className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Openingsuren</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {openCount} van {shops.length} winkels nu open
          </p>
        </div>
        <time className="text-sm text-gray-400 font-mono tabular-nums">
          {now.toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' })}
        </time>
      </header>

      {shops.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p className="mb-4">Nog geen winkels toegevoegd.</p>
          <button
            onClick={onAddShop}
            className="px-4 py-2 rounded-lg bg-open text-white text-sm font-medium hover:bg-open-mid transition-colors"
          >
            Eerste winkel toevoegen
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {sortedShops.map(shop => (
            <ShopRow key={shop.id} shop={shop} now={now} onEdit={onEditShop} />
          ))}
        </div>
      )}

      <button
        onClick={onAddShop}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-open text-white shadow-lg
          flex items-center justify-center text-2xl hover:bg-open-mid transition-colors
          focus:outline-none focus:ring-4 focus:ring-open/30"
        aria-label="Winkel toevoegen"
      >
        +
      </button>
    </div>
  );
}
