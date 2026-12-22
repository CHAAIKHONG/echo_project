// Peer-to-peer voice (WebRTC mesh). Signalling goes through the room state.
// Only a public STUN server is used, so very strict networks may fail to connect.
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }] };

export function createVoice(room, uid) {
  const sid = Math.random().toString(36).slice(2, 10);
  const peers = new Map();
  const seen = new Set();
  let stream = null;
  let active = false;
  let queue = Promise.resolve();

  const send = (to, toSid, type, data) =>
    room.push(`signals/${to}`, { from: uid, sid, toSid, type, data: JSON.stringify(data) });

  function drop(id) {
    const peer = peers.get(id);
    if (!peer) return;
    peer.pc.close();
    peer.audio.remove();
    peers.delete(id);
  }

  function connect(id, remoteSid) {
    drop(id);
    const pc = new RTCPeerConnection(ICE);
    const audio = document.createElement('audio');
    audio.autoplay = true;
    document.body.append(audio);
    const peer = { pc, audio, remoteSid, waiting: [] };
    peers.set(id, peer);
    pc.onicecandidate = (e) => e.candidate && send(id, remoteSid, 'ice', e.candidate.toJSON());
    pc.ontrack = (e) => {
      audio.srcObject = e.streams[0] || new MediaStream([e.track]);
      audio.play().catch(() => {});
    };
    if (stream) stream.getTracks().forEach((track) => pc.addTrack(track, stream));
    return peer;
  }

  async function handle(signal) {
    if (signal.toSid !== sid) return;
    const data = JSON.parse(signal.data);
    let peer = peers.get(signal.from);
    if (!peer || peer.remoteSid !== signal.sid) peer = connect(signal.from, signal.sid);
    const { pc } = peer;
    if (signal.type === 'ice') {
      if (pc.remoteDescription) await pc.addIceCandidate(data);
      else peer.waiting.push(data);
      return;
    }
    if (signal.type === 'offer' && !stream) pc.addTransceiver('audio', { direction: 'recvonly' });
    await pc.setRemoteDescription(data);
    for (const candidate of peer.waiting.splice(0)) await pc.addIceCandidate(candidate);
    if (signal.type === 'offer') {
      await pc.setLocalDescription(await pc.createAnswer());
      send(signal.from, signal.sid, 'answer', pc.localDescription.toJSON());
    }
  }

  return {
    muted: false,
    get on() { return active; },
    get listenOnly() { return active && !stream; },

    async start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      } catch {
        stream = null; // mic refused or missing: join as listener
      }
      active = true;
      await room.update({ [`signals/${uid}`]: null, [`players/${uid}/voice`]: sid });
    },

    toggleMute() {
      this.muted = !this.muted;
      stream?.getAudioTracks().forEach((track) => { track.enabled = !this.muted; });
      room.update({ [`players/${uid}/muted`]: this.muted });
    },

    /** Call on every room state change. */
    sync(state) {
      if (!active) return;
      const players = state.players || {};
      for (const [id, peer] of peers) {
        const p = players[id];
        if (!p || !p.online || p.voice !== peer.remoteSid) drop(id);
      }
      for (const [id, p] of Object.entries(players)) {
        if (id === uid || !p.online || !p.voice || peers.has(id) || uid > id) continue;
        const peer = connect(id, p.voice);
        if (!stream) peer.pc.addTransceiver('audio', { direction: 'recvonly' });
        queue = queue.then(async () => {
          await peer.pc.setLocalDescription(await peer.pc.createOffer({ offerToReceiveAudio: true }));
          await send(id, p.voice, 'offer', peer.pc.localDescription.toJSON());
        }).catch(console.warn);
      }
      for (const [key, signal] of Object.entries(state.signals?.[uid] || {})) {
        if (seen.has(key)) continue;
        seen.add(key);
        queue = queue.then(() => handle(signal)).catch(console.warn);
        room.update({ [`signals/${uid}/${key}`]: null });
      }
    },

    stop() {
      active = false;
      [...peers.keys()].forEach(drop);
      stream?.getTracks().forEach((track) => track.stop());
      stream = null;
    },
  };
}
