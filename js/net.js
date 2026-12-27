// Room state sync. Two backends with the same interface:
//   local    - localStorage + BroadcastChannel (several tabs of one browser; practice mode)
//   firebase - Realtime Database + anonymous auth (real online play)
// A room handle: watch(cb), get(), update({path: value}), push(path, value), present(), now(),
// leave(what): 'room' deletes the whole room, 'player' removes you, 'offline' keeps your seat for a rejoin

import { NAME } from './platform.js';
import { local, tab } from './storage.js';

const randomId = () => Math.random().toString(36).slice(2, 10);

function setPath(root, path, value) {
  const keys = path.split('/');
  let node = root;
  for (const k of keys.slice(0, -1)) {
    if (typeof node[k] !== 'object' || node[k] === null) node[k] = {};
    node = node[k];
  }
  if (value === null) delete node[keys.at(-1)];
  else node[keys.at(-1)] = value;
}

export function localBackend() {
  let uid = tab.get('echo-uid');
  if (!uid) tab.set('echo-uid', (uid = 'p' + randomId()));
  const channel = new BroadcastChannel('echo-rooms');
  // solo games left behind by closed tabs; rooms shared with friends are saves and stay
  for (const key of local.keys()) {
    if (!key.startsWith('echo-room-')) continue;
    const room = JSON.parse(local.get(key));
    if (!room?.save && Date.now() - (room?.meta?.createdAt || 0) > 864e5) local.remove(key);
  }

  return {
    online: false,
    uid,
    room(code) {
      const key = 'echo-room-' + code;
      const read = () => JSON.parse(local.get(key) || 'null');
      let listener = null;
      const emit = () => listener && listener(read());
      const onMessage = (e) => e.data === code && emit();
      const write = (mutate) => {
        const state = read() || {};
        mutate(state);
        local.set(key, JSON.stringify(state));
        channel.postMessage(code);
        queueMicrotask(emit);
      };
      const handle = {
        now: () => Date.now(),
        get: async () => read(),
        watch(cb) {
          listener = cb;
          channel.addEventListener('message', onMessage);
          queueMicrotask(emit);
        },
        update: async (map) => write((s) => Object.entries(map).forEach(([p, v]) => setPath(s, p, v))),
        async push(path, value) {
          const id = Date.now().toString(36) + randomId();
          await handle.update({ [`${path}/${id}`]: value });
          return id;
        },
        present() {
          window.addEventListener('pagehide', offline);
          handle.update({ [`players/${uid}/online`]: true });
        },
        async leave(what) {
          window.removeEventListener('pagehide', offline);
          channel.removeEventListener('message', onMessage);
          listener = null;
          if (what === 'room') { local.remove(key); channel.postMessage(code); } else await handle.update(what === 'player' ? { [`players/${uid}`]: null } : { [`players/${uid}/online`]: false, [`players/${uid}/left`]: true });
        },
      };
      const offline = () => write((s) => s.players?.[uid] && setPath(s, `players/${uid}/online`, false));
      return handle;
    },
  };
}

export async function firebaseBackend(config) {
  const [{ initializeApp }, auth, db] = await Promise.all([
    import('firebase/app'),
    import('firebase/auth'),
    import('firebase/database'),
  ]);
  const app = initializeApp(config);
  // the same places to remember the player as the default, without the code for sign-in windows
  const session = auth.initializeAuth(app, { persistence: [auth.indexedDBLocalPersistence, auth.browserLocalPersistence, auth.browserSessionPersistence] });
  await auth.signInAnonymously(session);
  const uid = session.currentUser.uid;
  if (NAME === 'meta') {
    // Facebook only allows the addresses entered in the dashboard: always start at the main one, over a web socket
    db.forceWebSockets();
    local.keys().filter((k) => k.startsWith('firebase:host:')).forEach(local.remove);
  }
  const database = db.getDatabase(app);
  let offset = 0;
  db.onValue(db.ref(database, '.info/serverTimeOffset'), (s) => { offset = s.val() || 0; });

  return {
    online: true,
    uid,
    room(code) {
      const root = db.ref(database, 'rooms/' + code);
      const mine = db.ref(database, `rooms/${code}/players/${uid}/online`);
      let stops = [];
      const handle = {
        now: () => Date.now() + offset,
        get: async () => (await db.get(root)).val(),
        watch(cb) { stops.push(db.onValue(root, (s) => cb(s.val()))); },
        update: (map) => db.update(root, map),
        async push(path, value) {
          const ref = db.push(db.ref(database, `rooms/${code}/${path}`));
          await db.set(ref, value);
          return ref.key;
        },
        present() {
          stops.push(db.onValue(db.ref(database, '.info/connected'), async (s) => {
            if (!s.val()) return;
            await db.onDisconnect(mine).set(false);
            await db.set(mine, true);
          }));
        },
        async leave(what) {
          stops.forEach((stop) => stop());
          stops = [];
          await db.onDisconnect(mine).cancel();
          if (what === 'room') await db.remove(root);
          else if (what === 'player') await db.remove(db.ref(database, `rooms/${code}/players/${uid}`));
          else await handle.update({ [`players/${uid}/online`]: false, [`players/${uid}/left`]: true });
        },
      };
      return handle;
    },
  };
}

export function newRoomCode() {
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 5 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
}
