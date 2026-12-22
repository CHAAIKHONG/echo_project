// Where the game is running: plain web page, CrazyGames, or the Steam desktop app.
// The build sets PLATFORM and ADS; everything else in the game only talks to the functions below.
/* global PLATFORM, ADS */
import { ADSENSE_CLIENT } from './links.js';

export const NAME = typeof PLATFORM === 'undefined' ? 'web' : PLATFORM;
const ADS_ON = typeof ADS === 'undefined' ? false : ADS;
const CRAZY = NAME === 'crazygames';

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
const adTest = NAME === 'web' && !ADSENSE_CLIENT && new URLSearchParams(location.search).get('ads') === 'test';
const GOOGLE_ADS = NAME === 'web' && (Boolean(ADSENSE_CLIENT) || adTest);

function loadGoogleAds() {
  window.adsbygoogle = window.adsbygoogle || [];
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

export const platform = {
  settings,
  onSettings: (cb) => listeners.add(cb),
  /** Peer-to-peer voice needs microphone access, which portals do not give to embedded games. */
  voice: !CRAZY,
  /** Friends on the portal join through its own invite system. */
  portal: CRAZY,
  desktop: NAME === 'steam',

  get language() {
    const locale = safe(() => sdk?.user.systemInfo?.locale) || navigator.language || 'en';
    return locale.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  },
  get touch() {
    const type = safe(() => sdk?.user.systemInfo?.device?.type);
    return type ? type !== 'desktop' : matchMedia('(pointer: coarse)').matches;
  },
  async username() {
    if (!sdk) return null;
    try { return (await sdk.user.getUser())?.username || null; } catch { return null; }
  },

  storage: {
    get: (key) => safe(() => (sdk ? sdk.data.getItem(key) : localStorage.getItem(key)), null),
    set: (key, value) => safe(() => (sdk ? sdk.data.setItem(key, value) : localStorage.setItem(key, value))),
  },

  loaded: () => sdk && safe(() => sdk.game.loadingStop()),
  play() { if (sdk && !playing) { playing = true; safe(() => sdk.game.gameplayStart()); } },
  pause() { if (sdk && playing) { playing = false; safe(() => sdk.game.gameplayStop()); } },
  celebrate: () => sdk && safe(() => sdk.game.happytime()),

  // ---- rooms and invites ----
  enterRoom: (code, joinable) => sdk && safe(() => sdk.game.updateRoom({ roomId: code, isJoinable: joinable, inviteParams: { room: code } })),
  leaveRoom: () => sdk && safe(() => sdk.game.leftRoom()),
  inviteLink: (code) => (sdk && safe(() => sdk.game.inviteLink({ room: code }))) || (NAME === 'steam' ? code : `${location.origin}${location.pathname}?room=${code}`),
  invitedRoom: () => (sdk && safe(() => sdk.game.inviteParams?.room || sdk.game.getInviteParam('room'))) || new URLSearchParams(location.search).get('room') || '',
  onInvite: (cb) => sdk && safe(() => sdk.game.addJoinRoomListener((params) => params?.room && cb(params.room))),
  get instantMultiplayer() { return Boolean(sdk && safe(() => sdk.game.isInstantMultiplayer)); },

  // ---- ads ----
  get rewardedAds() { return GOOGLE_ADS || Boolean(sdk && ADS_ON); },
  /** Shows a video ad and resolves true only if it finished. Sound is muted only while an ad really plays. */
  ad(type, { onStart, onEnd } = {}) {
    if (GOOGLE_ADS && type === 'rewarded') return googleRewardedAd({ onStart, onEnd });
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
