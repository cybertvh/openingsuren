import { supabase } from './supabase';

export async function fetchShops() {
  const { data, error } = await supabase
    .from('shops')
    .select('id, name, hours, exceptions')
    .order('created_at');
  if (error) throw error;
  return data;
}

export async function upsertShop(shop) {
  const { error } = await supabase
    .from('shops')
    .upsert(
      { id: shop.id, name: shop.name, hours: shop.hours, exceptions: shop.exceptions },
      { onConflict: 'id' }
    );
  if (error) throw error;
}

export async function deleteShop(id) {
  const { error } = await supabase.from('shops').delete().eq('id', id);
  if (error) throw error;
}

export function subscribeToShops(onChange) {
  const channel = supabase
    .channel('shops-realtime')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'shops' }, onChange)
    .subscribe();
  return () => supabase.removeChannel(channel);
}
