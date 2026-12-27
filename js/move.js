// Moving house: once the game has its own address (SITE_URL), visitors of the old one are sent there together with
// what their browser had saved, because a browser keeps saved data separately for every address.
import { NAME } from './platform.js';
import { OLD_URL, SITE_URL } from './links.js';
import { local } from './storage.js';

const MINE = /^echo-(?!room-|live$|nostats$)[\w-]+$/; // progress, settings, saved rooms; not half-played solo games

export function pack(store) {
  return `#move=${encodeURIComponent(JSON.stringify(Object.fromEntries(store.keys().filter((k) => MINE.test(k)).map((k) => [k, store.get(k)]))))}`;
}
/** Takes over the luggage, unless this browser already has a game of its own here. */
export function unpack(hash, store) {
  if (!hash.startsWith('#move=') || store.get('echo-progress')) return false;
  try {
    const entries = Object.entries(JSON.parse(decodeURIComponent(hash.slice(6)))).filter(([k, v]) => MINE.test(k) && typeof v === 'string' && v.length < 2e5);
    entries.forEach(([k, v]) => store.set(k, v));
    return entries.length > 0;
  } catch {
    return false;
  }
}

/** True if the page is on its way to the new address. */
export function moveHouse() {
  if (NAME !== 'web') return false;
  if (location.hash.startsWith('#move=')) {
    unpack(location.hash, local);
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (!SITE_URL || !location.href.startsWith(OLD_URL)) return false;
  location.replace(SITE_URL + location.search + pack(local));
  return true;
}
