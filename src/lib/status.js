import { DAYS, dayKeyFromDate, nextDayKey, toMinutes, dateKey } from './time';

function getVacationForDate(shop, date) {
  const key = dateKey(date);
  return shop.vacations?.find(v => key >= v.start && key <= v.end) ?? null;
}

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

function computeStatus(shop, now) {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const todayBlocks = getBlocksForDate(shop, now)
    .map(([s, e]) => [toMinutes(s), toMinutes(e)])
    .sort((a, b) => a[0] - b[0]);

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

  const upcoming = todayBlocks.filter(([s]) => s > nowMin);
  if (upcoming.length) {
    return { open: false, opensAt: upcoming[0][0], dayOffset: 0 };
  }

  for (let offset = 1; offset <= 14; offset++) {
    const future = new Date(now);
    future.setDate(future.getDate() + offset);
    const blocks = getBlocksForDate(shop, future)
      .map(([s, e]) => [toMinutes(s), toMinutes(e)])
      .sort((a, b) => a[0] - b[0]);

    if (blocks.length) {
      return { open: false, opensAt: blocks[0][0], dayOffset: offset, opensOnDate: future };
    }
  }

  return { open: false, opensAt: null, dayOffset: null };
}

export function getShopStatus(shop, now = new Date()) {
  const status = computeStatus(shop, now);
  if (!status.open && getVacationForDate(shop, now)) {
    return { ...status, onVacation: true };
  }
  return status;
}

export function isClosingSoon(status, thresholdMin = 30) {
  return status.open && status.remainingMin <= thresholdMin;
}
