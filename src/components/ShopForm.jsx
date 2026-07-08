import { useState } from 'react';
import DayHoursEditor from './DayHoursEditor';
import ExceptionsEditor from './ExceptionsEditor';
import VacationsEditor from './VacationsEditor';

const TABS = [
  { id: 'hours', label: 'Openingsuren' },
  { id: 'exceptions', label: 'Uitzonderingen' },
  { id: 'vacations', label: 'Verlof' },
];

export default function ShopForm({ shop, onSave, onDelete, onClose }) {
  const [draft, setDraft] = useState(shop);
  const [tab, setTab] = useState('hours');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isNew = !shop.name && Object.values(shop.hours).every(b => b.length === 0);

  function handleSave() {
    if (!draft.name.trim()) return;
    onSave(draft);
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-xl rounded-t-xl max-h-[90vh] flex flex-col">
        <header className="flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0">
          <h2 className="text-lg font-semibold text-gray-900">
            {isNew ? 'Nieuwe winkel' : draft.name || 'Winkel bewerken'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none px-2"
            aria-label="Sluiten"
          >
            ✕
          </button>
        </header>

        <div className="overflow-y-auto flex-1 px-4 py-4">
          <label className="block mb-4">
            <span className="block text-sm font-medium text-gray-700 mb-1">Naam</span>
            <input
              type="text"
              value={draft.name}
              onChange={e => setDraft({ ...draft, name: e.target.value })}
              placeholder="Bv. Bakkerij Janssens"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-open-mid/40 focus:border-open-mid"
              autoFocus
            />
          </label>

          <label className="block mb-4">
            <span className="block text-sm font-medium text-gray-700 mb-1">Website</span>
            <input
              type="url"
              value={draft.url ?? ''}
              onChange={e => setDraft({ ...draft, url: e.target.value })}
              placeholder="https://www.delhaize.be"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-open-mid/40 focus:border-open-mid"
            />
          </label>

          <div className="flex gap-1 mb-4 border-b border-gray-100">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors
                  ${tab === t.id
                    ? 'border-open text-open'
                    : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'hours' && (
            <DayHoursEditor
              hours={draft.hours}
              onChange={hours => setDraft({ ...draft, hours })}
            />
          )}
          {tab === 'exceptions' && (
            <ExceptionsEditor
              exceptions={draft.exceptions || {}}
              onChange={exceptions => setDraft({ ...draft, exceptions })}
            />
          )}
          {tab === 'vacations' && (
            <VacationsEditor
              vacations={draft.vacations || []}
              onChange={vacations => setDraft({ ...draft, vacations })}
            />
          )}
        </div>

        <footer className="flex items-center justify-between gap-2 px-4 py-3 border-t border-gray-100 shrink-0">
          {!isNew ? (
            confirmDelete ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Zeker?</span>
                <button
                  onClick={() => onDelete(draft.id)}
                  className="text-sm font-medium text-coral-600 hover:text-coral-800"
                >
                  Ja, verwijderen
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Annuleren
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmDelete(true)}
                className="text-sm font-medium text-gray-500 hover:text-coral-600"
              >
                Winkel verwijderen
              </button>
            )
          ) : <span />}

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800"
            >
              Annuleren
            </button>
            <button
              onClick={handleSave}
              disabled={!draft.name.trim()}
              className="px-4 py-2 rounded-md bg-open text-white text-sm font-medium hover:bg-open-mid disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Opslaan
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
