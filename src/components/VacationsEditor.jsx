export default function VacationsEditor({ vacations, onChange }) {
  function addVacation() {
    const today = new Date();
    const start = toDateStr(today);
    const end = toDateStr(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7));
    onChange([...vacations, { id: crypto.randomUUID(), start, end }]);
  }

  function updateVacation(id, field, value) {
    onChange(vacations.map(v => v.id === id ? { ...v, [field]: value } : v));
  }

  function removeVacation(id) {
    onChange(vacations.filter(v => v.id !== id));
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-gray-500">
        Voeg verlofperiodes toe. De winkel is gesloten voor alle dagen binnen de periode.
      </p>

      {vacations.length === 0 ? (
        <p className="text-sm text-gray-400 italic">Geen verlofperiodes ingesteld.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {vacations.map(v => (
            <div key={v.id} className="border border-gray-200 rounded-lg p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Verlofperiode</span>
                <button
                  onClick={() => removeVacation(v.id)}
                  className="text-gray-400 hover:text-coral-600 text-sm"
                >
                  Verwijderen
                </button>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <input
                  type="date"
                  value={v.start}
                  max={v.end}
                  onChange={e => updateVacation(v.id, 'start', e.target.value)}
                  className="border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-open-mid/40"
                />
                <span className="text-sm text-gray-400">tot en met</span>
                <input
                  type="date"
                  value={v.end}
                  min={v.start}
                  onChange={e => updateVacation(v.id, 'end', e.target.value)}
                  className="border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-open-mid/40"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={addVacation}
        className="text-sm text-open hover:text-open-mid font-medium text-left"
      >
        + Verlofperiode toevoegen
      </button>
    </div>
  );
}

function toDateStr(date) {
  return date.toISOString().slice(0, 10);
}
