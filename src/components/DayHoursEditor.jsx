import { useState } from 'react';
import { DAYS, DAY_LABELS } from '../lib/time';

const WORKDAYS = new Set(['ma', 'di', 'wo', 'do', 'vr']);
const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];

const selectClass = "border border-gray-300 rounded-md py-1.5 px-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-open-mid/40 focus:border-open-mid";

function TimeInput({ value, onChange }) {
  const [h, m] = (value || '09:00').split(':');
  const minuteOptions = MINUTES.includes(m) ? MINUTES : [...MINUTES, m].sort();
  return (
    <div className="flex items-center gap-0.5">
      <select value={h} onChange={e => onChange(`${e.target.value}:${m}`)} className={selectClass}>
        {HOURS.map(v => <option key={v} value={v}>{v}</option>)}
      </select>
      <span className="text-gray-400 text-xs">:</span>
      <select value={m} onChange={e => onChange(`${h}:${e.target.value}`)} className={selectClass}>
        {minuteOptions.map(v => <option key={v} value={v}>{v}</option>)}
      </select>
    </div>
  );
}

function TimeBlock({ block, onChange, onRemove }) {
  return (
    <div className="flex items-center gap-2">
      <TimeInput value={block[0]} onChange={v => onChange([v, block[1]])} />
      <span className="text-gray-400 text-sm shrink-0">tot</span>
      <TimeInput value={block[1]} onChange={v => onChange([block[0], v])} />
      <button
        onClick={onRemove}
        className="shrink-0 text-gray-400 hover:text-coral-600 text-sm px-1"
        aria-label="Tijdblok verwijderen"
      >
        ✕
      </button>
    </div>
  );
}

export default function DayHoursEditor({ hours, onChange }) {
  const [copyingDay, setCopyingDay] = useState(null);
  const [copyTargets, setCopyTargets] = useState(new Set());

  function updateDay(day, blocks) {
    onChange({ ...hours, [day]: blocks });
  }

  function addBlock(day) {
    const existing = hours[day] || [];
    const last = existing[existing.length - 1];
    updateDay(day, [...existing, [last ? last[1] : '09:00', '18:00']]);
  }

  function updateBlock(day, index, newBlock) {
    const existing = [...(hours[day] || [])];
    existing[index] = newBlock;
    updateDay(day, existing);
  }

  function removeBlock(day, index) {
    const existing = [...(hours[day] || [])];
    existing.splice(index, 1);
    updateDay(day, existing);
  }

  function startCopy(day) {
    setCopyingDay(day);
    setCopyTargets(new Set());
  }

  function toggleTarget(day) {
    setCopyTargets(prev => {
      const next = new Set(prev);
      next.has(day) ? next.delete(day) : next.add(day);
      return next;
    });
  }

  function setWorkdays() {
    setCopyTargets(new Set(DAYS.filter(d => d !== copyingDay && WORKDAYS.has(d))));
  }

  function setAllDays() {
    setCopyTargets(new Set(DAYS.filter(d => d !== copyingDay)));
  }

  function applyCopy() {
    const updated = { ...hours };
    for (const d of copyTargets) updated[d] = [...hours[copyingDay]];
    onChange(updated);
    setCopyingDay(null);
  }

  return (
    <div className="flex flex-col gap-3">
      {DAYS.map(day => {
        const blocks = hours[day] || [];
        const closed = blocks.length === 0;
        const isCopying = copyingDay === day;

        return (
          <div key={day} className="border-b border-gray-100 last:border-0 pb-2 pt-1">
            <div className="flex items-start gap-3">
              <span className="w-16 shrink-0 pt-1.5 text-sm font-medium text-gray-700">
                {DAY_LABELS[day]}
              </span>

              <div className="flex-1 min-w-0 flex flex-col gap-2">
                {closed ? (
                  <span className="text-sm text-gray-400 pt-1.5">Gesloten</span>
                ) : (
                  blocks.map((block, i) => (
                    <TimeBlock
                      key={i}
                      block={block}
                      onChange={nb => updateBlock(day, i, nb)}
                      onRemove={() => removeBlock(day, i)}
                    />
                  ))
                )}

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => addBlock(day)}
                    className="text-sm text-open hover:text-open-mid font-medium"
                  >
                    + Tijdblok toevoegen
                  </button>
                  {!closed && !isCopying && (
                    <button
                      onClick={() => startCopy(day)}
                      className="text-xs text-gray-400 hover:text-gray-600"
                    >
                      Kopieer
                    </button>
                  )}
                </div>
              </div>
            </div>

            {isCopying && (
              <div className="mt-2 border border-gray-200 rounded-lg p-3 flex flex-col gap-3">
                <div className="flex gap-2">
                  <button
                    onClick={setWorkdays}
                    className="text-xs px-2 py-1 rounded-md border border-gray-300 text-gray-600 hover:border-open hover:text-open"
                  >
                    Werkdagen
                  </button>
                  <button
                    onClick={setAllDays}
                    className="text-xs px-2 py-1 rounded-md border border-gray-300 text-gray-600 hover:border-open hover:text-open"
                  >
                    Alle dagen
                  </button>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {DAYS.filter(d => d !== day).map(d => (
                    <label key={d} className="flex items-center gap-1.5 text-sm text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={copyTargets.has(d)}
                        onChange={() => toggleTarget(d)}
                        className="rounded border-gray-300 text-open focus:ring-open-mid/40"
                      />
                      {DAY_LABELS[d]}
                    </label>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={applyCopy}
                    disabled={copyTargets.size === 0}
                    className="px-3 py-1.5 rounded-md bg-open text-white text-xs font-medium hover:bg-open-mid disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Toepassen
                  </button>
                  <button
                    onClick={() => setCopyingDay(null)}
                    className="px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700"
                  >
                    Annuleren
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
