export function createEmptyShop() {
  return {
    id: crypto.randomUUID(),
    name: '',
    hours: { ma: [], di: [], wo: [], do: [], vr: [], za: [], zo: [] },
    exceptions: {}
  };
}
