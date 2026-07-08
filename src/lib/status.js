import { DAYS, dayKeyFromDate, nextDayKey, toMinutes, dateKey } from './time';

/**
 * Geeft de actieve blokken terug voor een winkel op een specifieke datum,
 * rekening houdend met uitzonderingen.
 */
function getBlocksForDate(shop, date) {
  const key = dateKey(date);

  if (shop.vacations?.some(v => key >= v.start && key <= v.end)) {
    return [];
  }

  const exception = shop.exceptions?.[key];
  if (exception) {
    return exception.closed ? [] : (exception.hours || []);
  }

  const day = dayKeyFromDate(date);
  return shop.hours?.[day] || [];
}

/**
 * Berekent de huidige status van een winkel op basis van het huidige moment.
 * Retourneert een object met alle info die de UI nodig heeft.
 */
export function getShopStatus(shop, now = new Date()) {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const todayBlocks = getBlocksForDate(shop, now)
    .map(([s, e]) => [toMinutes(s), toMinutes(e)])
    .sort((a, b) => a[0] - b[0]);

  // Is er nu een blok actief?
  for (const [start, end] of todayBlocks) {
    if (nowMin >= start && nowMin < end) {
      return {
        open: true,
        closesAt: end,
        opensAt: start,
        remainingMin: end - nowMin,
        totalMin: end - start,
        dayOffset: 0
      };
    }
  }

  // Gesloten, maar opent er nog een blok later vandaag?
  const upcoming = todayBlocks.filter(([s]) => s > nowMin);
  if (upcoming.length) {
    return {
      open: false,
      opensAt: upcoming[0][0],
      dayOffset: 0
    };
  }

  // Zoek de volgende opening in de komende 14 dagen (incl. uitzonderingen)
  for (let offset = 1; offset <= 14; offset++) {
    const future = new Date(now);
    future.setDate(future.getDate() + offset);
    const blocks = getBlocksForDate(shop, future)
      .map(([s, e]) => [toMinutes(s), toMinutes(e)])
      .sort((a, b) => a[0] - b[0]);

    if (blocks.length) {
      return {
        open: false,
        opensAt: blocks[0][0],
        dayOffset: offset,
        opensOnDate: future
      };
    }
  }

  // Geen openingsuren gevonden binnen 14 dagen
  return { open: false, opensAt: null, dayOffset: null };
}

export function isClosingSoon(status, thresholdMin = 30) {
  return status.open && status.remainingMin <= thresholdMin;
}
