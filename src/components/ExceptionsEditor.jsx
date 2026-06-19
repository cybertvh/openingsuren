import { useState } from 'react';

function ExceptionRow({ date, exception, onChange, onRemove }) {
  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('nl-BE', {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  function toggleClosed() {
    if (exception.closed) {
      onChange({ closed: false, hours: [['09:00', '18:00']] });
    } else {
      onChange({ closed: true, hours: [] });
    }
  }

  function updateBlock(index, newBlock) {
    const hours = [...(exception.hours || [])];
    hours[index] = newBlock;
    onChange({ ...exception, hours });
  }

  function addBlock() {
    onChange({ ...exception, hours: [...(exception.hours || []), ['09:00', '18:00']] });
  }

  function removeBlock(index) {
    const hours = [...(exception.hours || [])];
    hours.splice(index, 1);
    onChange({ ...exception, hours });
  }

  return (
    <div className="border border-gray-200 rounded-lg p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-800 capitalize">{formattedDate}</span>
        <button onClick={onRemove} className="text-gray-400 hover:text-coral-600 text-sm">
          Verwijderen
        </button>
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
        <input
          type="checkbox"
          checked={exception.closed}
          onChange={toggleClosed}
          className="rounded border-gray-300 text-open focus:ring-open-mid/40"
        />
        Volledig gesloten
      </label>

      {!exception.closed && (
        <div className="flex flex-col gap-2 mt-2">
          {(exception.hours || []).map((block, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="time"
                value={block[0]}
                onChange={e => updateBlock(i, [e.target.value, block[1]])}
                className="border border-gray-300 rounded-md px-2 py-1.5 text-sm w-[110px] focus:outline-none focus:ring-2 focus:ring-open-mid/40"
              />
              <span className="text-gray-400 text-sm">tot</span>
              <input
                type="time"
                value={block[1]}
                onChange={e => updateBlock(i, [block[0], e.target.value])}
                className="border border-gray-300 rounded-md px-2 py-1.5 text-sm w-[110px] focus:outline-none focus:ring-2 focus:ring-open-mid/40"
              />
              <button onClick={() => removeBlock(i)} className="text-gray-400 hover:text-coral-600 text-sm px-1.5">
                ✕
              </button>
            </div>
          ))}
          <button onClick={addBlock} className="text-sm text-open hover:text-open-mid font-medium text-left">
            + Tijdblok toevoegen
          </button>
        </div>
      )}
    </div>
  );
}

export default function ExceptionsEditor({ exceptions, onChange }) {
  const [newDate, setNewDate] = useState('');

  function addException() {
    if (!newDate || exceptions[newDate]) return;
    onChange({ ...exceptions, [newDate]: { closed: true, hours: [] } });
    setNewDate('');
  }

  function updateException(date, value) {
    onChange({ ...exceptions, [date]: value });
  }

  function removeException(date) {
    const updated = { ...exceptions };
    delete updated[date];
    onChange(updated);
  }

  const sortedDates = Object.keys(exceptions).sort();

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-gray-500">
        Stel afwijkende uren in voor specifieke dagen, zoals feestdagen.
      </p>

      <div className="flex items-center gap-2">
        <input
          type="date"
          value={newDate}
          onChange={e => setNewDate(e.target.value)}
          className="border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-open-mid/40"
        />
        <button
          onClick={addException}
          disabled={!newDate || !!exceptions[newDate]}
          className="px-3 py-1.5 rounded-md bg-open text-white text-sm font-medium hover:bg-open-mid disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Uitzondering toevoegen
        </button>
      </div>

      {sortedDates.length === 0 ? (
        <p className="text-sm text-gray-400 italic">Geen uitzonderingen ingesteld.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {sortedDates.map(date => (
            <ExceptionRow
              key={date}
              date={date}
              exception={exceptions[date]}
              onChange={val => updateException(date, val)}
              onRemove={() => removeException(date)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
