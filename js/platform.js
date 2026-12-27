// Where the game is running: plain web page, CrazyGames, Facebook (Instant Games), or the Steam desktop app.
// The build sets PLATFORM and ADS; everything else in the game only talks to the functions below.
/* global PLATFORM, ADS, BUILD */
import { ADSENSE_CLIENT, H5_ADS, META_ADS, OLD_URL, SITE_URL } from './links.js';
import { local } from './storage.js';

export const NAME = typeof PLATFORM === 'undefined' ? 'web' : PLATFORM;
const ADS_ON = typeof ADS === 'undefined' ? false : ADS;
const CRAZY = NAME === 'crazygames';
const META = NAME === 'meta';

let sdk = null; // the CrazyGames SDK once it has started
const settings = { muteAudio: false, disableChat: false };
const listeners = new Set();
let playing = false;

const safe = (fn, fallback) => {
  try {
    const value = fn();
    if (value?.catch) value.catch(() => {});
    return value;
  } catch (error) {
    console.warn('platform:', error);
    return fallback;
  }
};

export async function initPlatform() {
  if (GOOGLE_ADS) loadGoogleAds();
  if (META) return void await startMeta();
  if (!CRAZY || !window.CrazyGames?.SDK) return;
  try {
    await Promise.race([
      window.CrazyGames.SDK.init(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('SDK init timed out')), 6000)),
    ]);
    sdk = window.CrazyGames.SDK;
    Object.assign(settings, sdk.game.settings);
    sdk.game.addSettingsChangeListener((next) => {
      Object.assign(settings, next);
      listeners.forEach((cb) => cb(settings));
    });
  } catch (error) {
    sdk = null; // the game stays fully playable without the SDK
    console.warn('CrazyGames SDK unavailable:', error);
  }
}

// ---- Google H5 Games Ads, for the plain web version ----
const adTest = NAME === 'web' && !(ADSENSE_CLIENT && H5_ADS) && new URLSearchParams(location.search).get('ads') === 'test';
const GOOGLE_ADS = NAME === 'web' && (Boolean(ADSENSE_CLIENT && H5_ADS) || adTest);

function loadGoogleAds() {
  window.adsbygoogle = window.adsbygoogle || [];
  window.adsbygoogle.requestNonPersonalizedAds = 1; // until the player allows more, see consent.js
  window.adsbygoogle.push({ preloadAdBreaks: 'on', sound: 'on' });
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  if (adTest) script.dataset.adbreakTest = 'on';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT || 'ca-pub-123456789'}`;
  document.head.append(script);
}

function googleRewardedAd({ onStart, onEnd }) {
  return new Promise((resolve) => {
    let state = 'waiting';
    let viewed = false;
    const finish = () => {
      clearTimeout(patience);
      state = 'over';
      resolve(viewed);
    };
    // a blocked script never answers
    const patience = setTimeout(() => state === 'waiting' && finish(), 8000);
    window.adsbygoogle.push({
      type: 'reward',
      name: 'reward',
      // the player has already pressed a button that says it plays an ad
      beforeReward: (show) => { if (state === 'waiting') { state = 'showing'; show(); } },
      beforeAd: () => onStart?.(),
      afterAd: () => onEnd?.(),
      adDismissed: () => {},
      adViewed: () => { viewed = true; },
      adBreakDone: () => state !== 'over' && finish(),
    });
  });
}

// ---- Facebook Instant Games (SDK 8, Zero Permissions) ----
let fb = null; // the SDK once it has started
let saved = null; // Meta keeps the player's data; this is our copy, or null while it could not be read
let saving = 0;
const within = (promise, ms) => Promise.race([promise, new Promise((_, no) => { setTimeout(() => no(new Error('timed out')), ms); })]);
const can = (name) => Boolean(fb && safe(() => fb.getSupportedAPIs().includes(name), false));

function saveMeta() {
  clearTimeout(saving);
  saving = 0;
  if (fb && saved) safe(() => fb.player.setDataAsync({ save: JSON.stringify(saved) }));
}

async function startMeta() {
  const kit = window.FBInstant;
  if (!kit) return;
  try {
    await within(kit.initializeAsync(), 15000);
    fb = kit;
    safe(() => fb.setLoadingProgress(50));
    try {
      saved = JSON.parse((await within(fb.player.getDataAsync(['save']), 8000))?.save || '{}');
    } catch (error) {
      console.warn('saved data unavailable:', error); // never overwrite it with an empty save
    }
    safe(() => fb.setLoadingProgress(100));
    const mute = (on) => { settings.muteAudio = on; listeners.forEach((cb) => cb(settings)); };
    safe(() => fb.onPause(() => { mute(true); if (saving) saveMeta(); }));
    safe(() => fb.onResume(() => mute(false)));
  } catch (error) {
    console.warn('Instant Games SDK unavailable:', error); // still playable
  }
}

// the test build can try the ads without real placements
const PLACES = typeof BUILD !== 'undefined' && BUILD === 'test' && new URLSearchParams(location.search).has('metaads') ? { rewarded: 'test-rewarded', midgame: 'test-midgame' } : META_ADS;
const metaAds = {}; // one prepared ad of each kind
let lastMetaAd = 0;
function prepareMetaAd(type) {
  const id = PLACES[type];
  const maker = type === 'rewarded' ? 'getRewardedVideoAsync' : 'getInterstitialAdAsync';
  if (!id || !can(maker)) return;
  const slot = { ad: null, ready: false };
  metaAds[type] = slot;
  slot.loading = (async () => {
    try {
      slot.ad = await fb[maker](id);
      await slot.ad.loadAsync();
      slot.ready = true;
    } catch (error) {
      if (error?.code !== 'CLIENT_UNSUPPORTED_OPERATION') setTimeout(prepareMetaAd, 60e3, type); // no ad to show just now
    }
    return slot.ready;
  })();
}
async function showMetaAd(type, { onStart, onEnd }) {
  const slot = metaAds[type];
  if (!slot) return false;
  // between cases: only when one is ready, and not too often
  if (type === 'midgame' && (!slot.ready || Date.now() - lastMetaAd < 120e3)) return false;
  if (!await within(slot.loading, 8000).catch(() => false)) return false;
  onStart?.();
  try {
    await slot.ad.showAsync();
    return true;
  } catch {
    return false; // closed early
  } finally {
    onEnd?.();
    lastMetaAd = Date.now();
    prepareMetaAd(type);
  }
}

/** The picture of an invitation, as the data URL that the SDK asks for. */
async function invitePicture() {
  const img = new Image();
  img.src = 'img/invite.jpg';
  await img.decode();
  const canvas = Object.assign(document.createElement('canvas'), { width: img.naturalWidth, height: img.naturalHeight });
  canvas.getContext('2d').drawImage(img, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.85);
}

export const platform = {
  settings,
  onSettings: (cb) => listeners.add(cb),
  /** Peer-to-peer voice needs microphone access, which portals do not give to embedded games. */
  voice: !CRAZY && !META,
  /** Friends on the portal join through its own invite system. */
  portal: CRAZY || META,
  desktop: NAME === 'steam',

  get language() {
    const locale = safe(() => sdk?.user.systemInfo?.locale) || safe(() => fb?.getLocale()) || navigator.language || 'en';
    return locale.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  },
  get touch() {
    const type = safe(() => sdk?.user.systemInfo?.device?.type);
    if (/^(IOS|ANDROID)$/i.test(safe(() => fb?.getPlatform()) || '')) return true;
    return type ? type !== 'desktop' : matchMedia('(pointer: coarse)').matches;
  },
  async username() {
    if (!sdk) return null;
    try { return (await sdk.user.getUser())?.username || null; } catch { return null; }
  },

  storage: {
    get: (key) => safe(() => (sdk ? sdk.data.getItem(key) : saved ? saved[key] ?? null : local.get(key)), null),
    set: (key, value) => safe(() => {
      if (sdk) return sdk.data.setItem(key, value);
      if (!saved) return local.set(key, value);
      saved[key] = value;
      saving ||= setTimeout(saveMeta, 1000);
      return undefined;
    }),
  },

  loaded: () => {
    if (sdk) safe(() => sdk.game.loadingStop());
    if (fb) safe(() => fb.startGameAsync().then(() => ['rewarded', 'midgame'].forEach(prepareMetaAd)));
  },
  play() { if (sdk && !playing) { playing = true; safe(() => sdk.game.gameplayStart()); } },
  pause() { if (sdk && playing) { playing = false; safe(() => sdk.game.gameplayStop()); } },
  celebrate: () => sdk && safe(() => sdk.game.happytime()),

  // ---- rooms and invites ----
  enterRoom: (code, joinable) => sdk && safe(() => sdk.game.updateRoom({ roomId: code, isJoinable: joinable, inviteParams: { room: code } })),
  leaveRoom: () => sdk && safe(() => sdk.game.leftRoom()),
  /** Facebook has its own window for inviting friends. */
  get canInvite() { return can('inviteAsync') || can('shareAsync'); },
  async invite(code, text) {
    try {
      const message = { image: await invitePicture(), text, data: { room: code } };
      if (can('inviteAsync')) await fb.inviteAsync(message);
      else await fb.shareAsync({ intent: 'INVITE', ...message });
      return true;
    } catch (error) {
      return error?.code === 'USER_INPUT'; // the player closed the window
    }
  },
  inviteLink: (code) => (sdk && safe(() => sdk.game.inviteLink({ room: code }))) || (NAME === 'steam' || META ? code : `${location.origin}${location.pathname}?room=${code}`),
  invitedRoom: () => (fb && safe(() => fb.getEntryPointData()?.room)) || (sdk && safe(() => sdk.game.inviteParams?.room || sdk.game.getInviteParam('room'))) || new URLSearchParams(location.search).get('room') || '',
  onInvite: (cb) => sdk && safe(() => sdk.game.addJoinRoomListener((params) => params?.room && cb(params.room))),
  get instantMultiplayer() { return Boolean(sdk && safe(() => sdk.game.isInstantMultiplayer)); },

  /** The privacy page. Facebook only opens other sites through its own function. */
  privacyLink: META ? () => safe(() => fb?.openExternalLinkAsync(`${SITE_URL || OLD_URL}privacy.html`)) : null,

  // ---- ads ----
  googleAds: GOOGLE_ADS,
  personalAds: (on) => { if (GOOGLE_ADS) window.adsbygoogle.requestNonPersonalizedAds = on ? 0 : 1; },
  get rewardedAds() { return GOOGLE_ADS || Boolean(sdk && ADS_ON) || Boolean(PLACES.rewarded && can('getRewardedVideoAsync')); },
  /** Shows a video ad and resolves true only if it finished. Sound is muted only while an ad really plays. */
  ad(type, { onStart, onEnd } = {}) {
    if (GOOGLE_ADS && type === 'rewarded') return googleRewardedAd({ onStart, onEnd });
    if (META) return showMetaAd(type, { onStart, onEnd });
    if (!sdk || !ADS_ON) return Promise.resolve(false);
    return new Promise((resolve) => {
      let started = false;
      const finish = (done) => {
        if (started) onEnd?.();
        resolve(done);
      };
      safe(() => sdk.ad.requestAd(type, {
        adStarted: () => { started = true; onStart?.(); },
        adFinished: () => finish(true),
        adError: () => finish(false),
      }), null);
    });
  },
};
