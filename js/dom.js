// Tiny DOM builder. Text always goes in as text nodes, so player input is never parsed as HTML.
function fill(el, props, children) {
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...children.flat(3).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}
export const h = (tag, props, ...children) => fill(document.createElement(tag), props, children);
export const s = (tag, props, ...children) => fill(document.createElementNS('http://www.w3.org/2000/svg', tag), props, children);

/** Replaces everything inside el, skipping the null and false children that conditions leave behind. */
export const put = (el, ...children) => {
  el.replaceChildren();
  return fill(el, null, children);
};

export const PLAYER_COLORS = ['#ff5a4a', '#22b8cf', '#f4b92f', '#5fd38a', '#c08bff', '#ff9d5c'];

export function toast(text, kind = '') {
  const box = document.getElementById('toasts');
  const item = h('div', { class: `toast ${kind}` }, text);
  box.append(item);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => item.remove(), kind === 'award' ? 6000 : 4200);
  return item;
}
