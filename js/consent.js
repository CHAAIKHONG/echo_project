// What the player allows on the web version: anonymous totals that need a note on the device, and personalised ads.
// Until they choose, nothing beyond what the game needs is stored and Google is asked for general ads only.
import { NAME, platform } from './platform.js';
import { local } from './storage.js';
import { audio } from './audio.js';
import { h } from './dom.js';
import { t } from './i18n.js';
import { PRIVACY_URL } from './links.js';

const KEY = 'echo-consent';
const read = () => {
  try { return JSON.parse(local.get(KEY)) || {}; } catch { return {}; }
};
let changed = () => {};
export const onConsent = (cb) => { changed = cb; };

/** { stats, ads }: true or false, or null while the player has not chosen. */
export function consent() {
  const saved = read();
  const signal = navigator.globalPrivacyControl ? false : null; // the browser has already answered
  return { stats: saved.stats ?? signal, ads: saved.ads ?? signal };
}
/** Ads are only asked about where they exist; when they are switched on later, the question comes back once. */
export const mustAsk = () => NAME === 'web' && (consent().stats === null || (platform.googleAds && consent().ads === null));

export function decide(choice) {
  const next = { stats: choice.stats, at: new Date().toISOString().slice(0, 10) };
  if (platform.googleAds) next.ads = choice.ads;
  local.set(KEY, JSON.stringify({ ...read(), ...next }));
  changed();
}

const press = (label, action, cls = '') => h('button', { type: 'button', class: cls, onclick: () => { audio.play('click'); action(); } }, label);

/** The slip at the bottom of the menu. Accepting and refusing are equally easy. */
export function consentBar(redraw) {
  if (!mustAsk()) return null;
  const answer = (yes) => { decide({ stats: yes, ads: yes }); redraw(); };
  return h('section', { class: 'consent', 'aria-label': t('cookieTitle') },
    h('h2', null, t('cookieTitle')),
    h('p', null, t(platform.googleAds ? 'cookieTextAds' : 'cookieText'), ' ', h('a', { href: `${PRIVACY_URL}#cookies`, target: '_blank', rel: 'noopener' }, t('cookieMore'))),
    h('div', { class: 'row wrap' }, press(t('cookieAll'), () => answer(true), 'yes'), press(t('cookieNone'), () => answer(false), 'yes'), press(t('cookiePick'), () => consentPanel(redraw), 'quiet')));
}

export function consentPanel(redraw) {
  document.querySelector('.cookies')?.remove();
  const now = consent();
  const line = (name, text, { on = false, fixed = false } = {}) => {
    const input = h('input', { type: 'checkbox', checked: on, disabled: fixed });
    return { input, el: h('label', { class: 'cookie' }, input, h('b', null, name), h('span', null, text)) };
  };
  const needed = line(t('cookieNeeded'), t('cookieNeededText'), { on: true, fixed: true });
  const stats = line(t('cookieStats'), t('cookieStatsText'), { on: now.stats === true });
  const ads = platform.googleAds ? line(t('cookieAds'), t('cookieAdsText'), { on: now.ads === true }) : null;
  const close = () => { box.remove(); window.removeEventListener('keydown', esc, true); };
  const esc = (e) => { if (e.code === 'Escape') { e.stopPropagation(); close(); } };
  const save = (choice) => { decide(choice); close(); redraw?.(); };
  const box = h('div', { class: 'overlay settings cookies', onpointerdown: (e) => e.target === box && close() },
    h('section', { class: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('cookiePick'), tabindex: '-1' },
      h('header', null, h('h2', null, t('cookiePick')), h('button', { class: 'x', 'aria-label': t('close'), onclick: close }, '✕')),
      h('div', { class: 'panelbody stack' }, needed.el, stats.el, ads?.el,
        h('div', { class: 'row wrap' }, press(t('cookieSave'), () => save({ stats: stats.input.checked, ads: ads?.input.checked }), 'primary'), press(t('cookieAll'), () => save({ stats: true, ads: true }))))));
  document.body.append(box);
  window.addEventListener('keydown', esc, true);
  box.firstChild.focus({ preventScroll: true });
}
