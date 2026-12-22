// Room state sync. Two backends with the same interface:
//   local    - localStorage + BroadcastChannel (several tabs of one browser; practice mode)
//   firebase - Realtime Database + anonymous auth (real online play)
// A room handle: watch(cb), get(), update({path: value}), push(path, value), present(), leave(), now()

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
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
  let uid = sessionStorage.getItem('echo-uid');
  if (!uid) sessionStorage.setItem('echo-uid', (uid = 'p' + randomId()));
  const channel = new BroadcastChannel('echo-rooms');

  return {
    online: false,
    uid,
    room(code) {
      const key = 'echo-room-' + code;
      const read = () => JSON.parse(localStorage.getItem(key) || 'null');
      let listener = null;
      const emit = () => listener && listener(read());
      const onMessage = (e) => e.data === code && emit();
      const write = (mutate) => {
        const state = read() || {};
        mutate(state);
        localStorage.setItem(key, JSON.stringify(state));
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
        async leave(remove) {
          window.removeEventListener('pagehide', offline);
          channel.removeEventListener('message', onMessage);
          listener = null;
          await handle.update(remove ? { [`players/${uid}`]: null } : { [`players/${uid}/online`]: false });
        },
      };
      const offline = () => write((s) => s.players?.[uid] && setPath(s, `players/${uid}/online`, false));
      return handle;
    },
  };
}

export async function firebaseBackend(config) {
  const [{ initializeApp }, auth, db] = await Promise.all([
    import(SDK + 'firebase-app.js'),
    import(SDK + 'firebase-auth.js'),
    import(SDK + 'firebase-database.js'),
  ]);
  const app = initializeApp(config);
  const session = auth.getAuth(app);
  await auth.signInAnonymously(session);
  const uid = session.currentUser.uid;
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
        async leave(remove) {
          stops.forEach((stop) => stop());
          stops = [];
          await db.onDisconnect(mine).cancel();
          if (remove) await db.remove(db.ref(database, `rooms/${code}/players/${uid}`));
          else await db.set(mine, false);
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
