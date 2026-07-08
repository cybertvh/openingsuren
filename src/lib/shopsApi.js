import { supabase } from './supabase';

export async function fetchShops() {
  const { data, error } = await supabase
    .from('shops')
    .select('id, name, url, hours, exceptions, vacations')
    .order('created_at');
  if (error) throw error;
  return data;
}

export async function upsertShop(shop) {
  const { error } = await supabase
    .from('shops')
    .upsert(
      { id: shop.id, name: shop.name, url: shop.url ?? '', hours: shop.hours, exceptions: shop.exceptions, vacations: shop.vacations ?? [] },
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
