// Rooms are save files: the cases a team has closed live inside the room, not with the person who opened it.
// This browser keeps a list of the rooms it has been in, with a copy of their progress, so they can be continued.
import { platform } from './platform.js';

const KEY = 'echo-rooms';
const KEEP = 20;

const read = () => {
  try { return JSON.parse(platform.storage.get(KEY)) || {}; } catch { return {}; }
};
const write = (rooms) => platform.storage.set(KEY, JSON.stringify(rooms));

/** Most recent first: { code, names, progress, unsealed, at }. */
export const savedRooms = () => Object.entries(read()).map(([code, r]) => ({ code, ...r })).sort((a, b) => b.at - a.at);

export function rememberRoom(code, { names, save }) {
  const rooms = read();
  const before = rooms[code];
  const next = { names: names.length ? names : before?.names || [], progress: save?.progress || {}, unsealed: save?.unsealed || {} };
  if (before && JSON.stringify([before.names, before.progress, before.unsealed]) === JSON.stringify([next.names, next.progress, next.unsealed]) && Date.now() - before.at < 6e4) return;
  rooms[code] = { ...next, at: Date.now() };
  for (const old of Object.keys(rooms).sort((a, b) => rooms[b].at - rooms[a].at).slice(KEEP)) delete rooms[old];
  write(rooms);
}

export function forgetRoom(code) {
  const rooms = read();
  delete rooms[code];
  write(rooms);
}

/** What a match leaves behind. Cleared before the next one and when a room is put away, so that saves stay small. */
export const CLEAN = { solved: null, wrong: null, hints: null, read: null, notes: null, chat: null, pings: null, echo: null };
