import { getLang, t } from './i18n.js';

/** 화면 조각 만들기. 글은 늘 글자로만 넣어, 전사문에 태그가 섞여 있어도 실행되지 않습니다. */
export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(3).filter((x) => x !== null && x !== undefined && x !== false).map((x) => (typeof x === 'number' ? String(x) : x)));
  return el;
}

const PATHS = {
  mic: 'M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 0 0-7 0v5A3.5 3.5 0 0 0 12 15zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3',
  file: 'M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4',
  gear: 'M4 7h9m4 0h3M4 17h3m4 0h9M15 4.5v5M9 14.5v5',
  back: 'M14.5 5l-7 7 7 7', more: 'M5 12h.01M12 12h.01M19 12h.01', copy: 'M9 9h10v11H9zM5 15V4h10',
  note: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8.5 8h7M8.5 12h7M8.5 16h4',
  play: 'M8 5l11 7-11 7z', pause: 'M8 5v14M16 5v14', flag: 'M6 21V4h11l-2.5 4L17 12H6', moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z', stop: 'M7 7h10v10H7z',
  check: 'M5 12.5l4.5 4.5L19 7.5', warn: 'M12 4l9 16H3zM12 10v4.5M12 17.4v.1', go: 'M9.5 5l7 7-7 7',
};
export function icon(name, size = 24) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': 'true', class: `i i-${name}` })) svg.setAttribute(k, v);
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('d', PATHS[name]);
  svg.append(p);
  return svg;
}

const locale = () => ({ ko: 'ko-KR', en: 'en-GB', de: 'de-AT' })[getLang()];
export const timeOf = (ts) => new Date(ts * 1000).toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' });
export function dayOf(ts, now = Date.now()) {
  const d = new Date(ts * 1000), start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const days = Math.floor((start - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000 + 0.5);
  if (days === 0) return t('today');
  if (days === 1) return t('yesterday');
  return d.toLocaleDateString(locale(), { year: d.getFullYear() === start.getFullYear() ? undefined : 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
}
export const titleOf = (m) => m.title || t('meeting_at', { d: new Date(m.started_at * 1000).toLocaleDateString(locale(), { month: 'long', day: 'numeric' }) });

export const isPhone = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
export const isInstalled = () => navigator.standalone === true || !!window.matchMedia?.('(display-mode: standalone)').matches;
