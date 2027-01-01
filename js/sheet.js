import { t } from './i18n.js';
import { h } from './util.js';

/** 아래에서 올라오는 창. 고른 값을 돌려주고, 바깥을 누르면 null입니다. */
export function sheet(build, { label = '' } = {}) {
  return new Promise((done) => {
    const before = document.activeElement;
    let closed = false;
    const close = (value = null) => {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', key);
      for (const e of ['resize', 'scroll']) window.visualViewport?.removeEventListener(e, fit);
      back.classList.add('leaving');
      setTimeout(() => back.remove(), 200);
      before?.focus?.();
      done(value);
    };
    const key = (e) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const all = [...box.querySelectorAll('button,input,a[href]')];
      const at = all.indexOf(document.activeElement);
      const to = e.shiftKey ? at <= 0 && all.at(-1) : at === all.length - 1 && all[0];
      if (to) {
        e.preventDefault();
        to.focus();
      }
    };
    const box = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': label });
    box.append(h('div', { class: 'grip' }), ...[build(close)].flat().filter(Boolean));
    const back = h('div', { class: 'backdrop', onclick: (e) => e.target === back && close() }, box);
    document.body.append(back);
    document.addEventListener('keydown', key);
    // 아이폰의 키보드는 화면 위에 겹쳐 올라옵니다. 가려지지 않게 창을 그만큼 올립니다
    const fit = () => {
      const v = window.visualViewport;
      back.style.bottom = `${Math.max(0, window.innerHeight - v.height - v.offsetTop)}px`;
    };
    for (const e of ['resize', 'scroll']) window.visualViewport?.addEventListener(e, fit);
    const input = box.querySelector('input');
    if (input) input.focus();
    else box.querySelector('button')?.focus({ preventScroll: true });
  });
}

export const ask = (title, body, go, { danger = false, cancel = t('cancel') } = {}) => sheet((close) => [
  h('h2', {}, title), body && h('p', { class: 'sub' }, body),
  h('button', { class: `main ${danger ? 'red' : ''}`, onclick: () => close(true) }, go),
  h('button', { class: 'main soft', onclick: () => close(false) }, cancel),
], { label: title });

export const askText = (title, body, value) => sheet((close) => {
  const input = h('input', { value, maxlength: 120, autocomplete: 'off', enterkeyhint: 'done', 'aria-label': title });
  return [h('h2', {}, title), body && h('p', { class: 'sub' }, body),
    h('form', { onsubmit: (e) => { e.preventDefault(); close(input.value); } }, input, h('button', { class: 'main', type: 'submit' }, t('save'))),
    h('button', { class: 'main soft', onclick: () => close(null) }, t('cancel'))];
}, { label: title });

/** 고를 것이 여럿인 창. [{label, value, danger, icon}] */
export const choose = (title, options) => sheet((close) => [
  title && h('h2', {}, title),
  h('div', { class: 'list' }, options.filter(Boolean).map((o) => h('button', { class: `row ${o.danger ? 'danger' : ''}`, onclick: () => close(o.value) }, o.icon, h('span', {}, o.label)))),
  h('button', { class: 'main soft', onclick: () => close(null) }, t('cancel')),
], { label: title });
