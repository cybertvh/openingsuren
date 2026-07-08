export function createEmptyShop() {
  return {
    id: crypto.randomUUID(),
    name: '',
    url: '',
    hours: { ma: [], di: [], wo: [], do: [], vr: [], za: [], zo: [] },
    exceptions: {},
    vacations: []
  };
}
