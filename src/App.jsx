import { useState, useEffect } from 'react';
import Overview from './components/Overview';
import ShopForm from './components/ShopForm';
import { createEmptyShop } from './lib/storage';
import { fetchShops, upsertShop, deleteShop, subscribeToShops } from './lib/shopsApi';
import { SAMPLE_SHOPS } from './lib/sampleData';

export default function App() {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingShop, setEditingShop] = useState(null);

  useEffect(() => {
    fetchShops()
      .then(data => setShops(data.length > 0 ? data : SAMPLE_SHOPS))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    return subscribeToShops((payload) => {
      if (payload.eventType === 'INSERT') {
        setShops(prev => prev.some(s => s.id === payload.new.id) ? prev : [...prev, payload.new]);
      } else if (payload.eventType === 'UPDATE') {
        setShops(prev => prev.map(s => s.id === payload.new.id ? payload.new : s));
      } else if (payload.eventType === 'DELETE') {
        setShops(prev => prev.filter(s => s.id !== payload.old.id));
      }
    });
  }, []);

  async function handleSaveShop(updatedShop) {
    setEditingShop(null);
    setShops(prev => {
      const exists = prev.some(s => s.id === updatedShop.id);
      return exists
        ? prev.map(s => s.id === updatedShop.id ? updatedShop : s)
        : [...prev, updatedShop];
    });
    await upsertShop(updatedShop);
  }

  async function handleDeleteShop(id) {
    setEditingShop(null);
    setShops(prev => prev.filter(s => s.id !== id));
    await deleteShop(id);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400 text-sm">Laden…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Overview
        shops={shops}
        onEditShop={setEditingShop}
        onAddShop={() => setEditingShop(createEmptyShop())}
      />
      {editingShop && (
        <ShopForm
          shop={editingShop}
          onSave={handleSaveShop}
          onDelete={handleDeleteShop}
          onClose={() => setEditingShop(null)}
        />
      )}
    </div>
  );
}
