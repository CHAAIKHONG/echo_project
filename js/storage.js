// Browser storage that never throws. Inside a frame on another site the browser may refuse it; the game then
// remembers things until the page is closed.
function store(kind) {
  let box = null;
  try {
    box = window[kind];
    box.setItem('echo-probe', '1');
    box.removeItem('echo-probe');
  } catch { box = null; }
  const memory = new Map();
  return {
    get: (key) => (box ? box.getItem(key) : memory.get(key) ?? null),
    set: (key, value) => { if (box) box.setItem(key, value); else memory.set(key, String(value)); },
    remove: (key) => { if (box) box.removeItem(key); else memory.delete(key); },
    keys: () => (box ? Object.keys(box) : [...memory.keys()]),
  };
}
export const local = store('localStorage');
export const tab = store('sessionStorage');
