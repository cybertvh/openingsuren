import { DAYS, DAY_LABELS } from '../lib/time';

function TimeBlock({ block, onChange, onRemove }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="time"
        value={block[0]}
        onChange={e => onChange([e.target.value, block[1]])}
        className="border border-gray-300 rounded-md px-2 py-1.5 text-sm w-[110px] focus:outline-none focus:ring-2 focus:ring-open-mid/40 focus:border-open-mid"
      />
      <span className="text-gray-400 text-sm">tot</span>
      <input
        type="time"
        value={block[1]}
        onChange={e => onChange([block[0], e.target.value])}
        className="border border-gray-300 rounded-md px-2 py-1.5 text-sm w-[110px] focus:outline-none focus:ring-2 focus:ring-open-mid/40 focus:border-open-mid"
      />
      <button
        onClick={onRemove}
        className="text-gray-400 hover:text-coral-600 text-sm px-1.5"
        aria-label="Tijdblok verwijderen"
      >
        ✕
      </button>
    </div>
  );
}

export default function DayHoursEditor({ hours, onChange }) {
  function updateDay(day, blocks) {
    onChange({ ...hours, [day]: blocks });
  }

  function addBlock(day) {
    const existing = hours[day] || [];
    const last = existing[existing.length - 1];
    const defaultStart = last ? last[1] : '09:00';
    updateDay(day, [...existing, [defaultStart, '18:00']]);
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

  return (
    <div className="flex flex-col gap-3">
      {DAYS.map(day => {
        const blocks = hours[day] || [];
        const closed = blocks.length === 0;

        return (
          <div key={day} className="flex items-start gap-3 py-2 border-b border-gray-100 last:border-0">
            <span className="w-20 pt-1.5 text-sm font-medium text-gray-700 shrink-0">
              {DAY_LABELS[day]}
            </span>

            <div className="flex-1 flex flex-col gap-2">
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

              <button
                onClick={() => addBlock(day)}
                className="text-sm text-open hover:text-open-mid font-medium text-left"
              >
                + Tijdblok toevoegen
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
