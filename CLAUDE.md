# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server (http://localhost:5173)
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

No test runner or linter is configured.

## Architecture

A single-page React PWA (Vite + Tailwind) that tracks shop opening hours. All data lives in the browser's `localStorage` — there is no backend.

**State flow:** `App.jsx` owns the single `shops` array and the `editingShop` modal state. Every change is persisted immediately via `useEffect → saveShops()`.

**Two screens:**
- `Overview` — read-only list; each `ShopRow` calls `getShopStatus()` to show open/closed state and time remaining.
- `ShopForm` — modal slide-in for add/edit/delete; contains `DayHoursEditor` (per-weekday time blocks) and `ExceptionsEditor` (date-specific overrides).

**Shop data shape:**
```js
{
  id: string,          // crypto.randomUUID()
  name: string,
  hours: {             // weekday keys: ma di wo do vr za zo
    ma: [['09:00', '18:00'], ...],
    ...
  },
  exceptions: {        // keyed by 'YYYY-MM-DD'
    '2025-12-25': { closed: true },
    '2025-12-26': { hours: [['10:00', '16:00']] }
  }
}
```

**Status logic (`src/lib/status.js`):** `getShopStatus(shop, now)` checks exceptions first, then regular weekday hours. If the shop is closed now, it looks ahead up to 14 days to find the next opening. Returns `{ open, remainingMin, closesAt, opensAt, dayOffset }`.

**Time utilities (`src/lib/time.js`):** All internal time math uses minutes-since-midnight (`toMinutes('HH:MM')`). Day keys use Dutch abbreviations (`ma`–`zo`).
