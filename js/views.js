import { LANGS, getLang, t } from './i18n.js';
import { NAME } from './name.js';
import { ask, askText, choose, sheet } from './sheet.js';
import { dayOf, h, icon, isInstalled, timeOf, titleOf } from './util.js';

const nameOf = (m, who) => m.names[who] || `${t('speaker')} ${who}`;
const peopleOf = (m) => [...new Set(m.parts.map((p) => p.who).filter(Boolean))];
export const asText = (m) => `${titleOf(m)}\n${dayOf(m.started_at)} ${timeOf(m.started_at)}\n\n${m.parts.map((p) => (p.who ? `${nameOf(m, p.who)}: ${p.text}` : p.text)).join('\n\n') || t('nothing')}\n`;

export class Views {
  constructor(app, root) {
    Object.assign(this, { app, root, words: '' });
    app.addEventListener('change', () => this.draw());
    app.addEventListener('toast', ({ detail: d }) => this.toast(d.text, d.action));
    addEventListener('popstate', () => this.read());
    this.read();
  }

  read() {
    const [, a, ...b] = location.hash.split('/');
    this.route = a === 'm' ? ['meeting', decodeURIComponent(b.join('/'))] : ['setup', 'settings'].includes(a) ? [a] : ['home'];
    if (this.route[0] === 'home' && !this.app.prefs.seen) this.route = ['setup'];
    this.draw();
  }

  go(path) {
    history.pushState({}, '', `#/${path}`);
    this.read();
    scrollTo(0, 0);
  }

  draw() {
    document.documentElement.lang = getLang();
    document.title = NAME;
    const [name, id] = this.route;
    const keep = document.activeElement?.matches?.('input[type=search]') ? document.activeElement.selectionStart : null;
    this.root.replaceChildren(this[name](id));
    if (keep !== null) {
      const i = this.root.querySelector('input[type=search]');
      i?.focus();
      i?.setSelectionRange(keep, keep);
    }
  }

  toast(text, action) {
    document.querySelector('.toast')?.remove();
    const el = h('div', { class: 'toast', role: 'status' }, h('span', {}, text), action && h('button', { onclick: () => { el.remove(); this.go(action.go); } }, action.label));
    document.body.append(el);
    setTimeout(() => el.remove(), action ? 9000 : 4500);
  }

  bar = (title, more) => h('div', { class: 'bar' }, h('button', { class: 'icon', 'aria-label': t('back'), onclick: () => this.leave() }, icon('back')), h('h1', {}, title), more || h('span', { class: 'icon' }));
  /** 처음 설정은 건너뛸 수 있고, 한 번 나가면 저절로 다시 뜨지 않습니다. */
  leave() {
    if (!this.app.prefs.seen) this.app.setPrefs({ seen: true });
    this.go('');
  }

  warn = () => this.app.broken && h('div', { class: 'banner', role: 'alert' }, icon('warn', 20), h('span', {}, t('store_bad')));
  open = (app) => h('button', { class: 'main soft', onclick: () => this.app.phone.open(app) }, icon(app === 'notes' ? 'note' : 'file', 20), t(app));

  // ---------- 목록 ----------

  home() {
    const { app } = this;
    const hit = (x) => !this.words || (x.kind === 'text' && asText(x).toLowerCase().includes(this.words.toLowerCase()));
    const list = app.list.filter(hit);
    const texts = app.items.filter((x) => x.kind === 'text').length;
    const out = [];
    let day = '';
    for (const x of list) {
      if (dayOf(x.started_at) !== day) out.push(h('h2', { class: 'day' }, day = dayOf(x.started_at)));
      out.push(x.kind === 'text' ? this.textCard(x) : this.startCard(x));
    }
    return h('main', { class: 'view' },
      h('div', { class: 'top' }, h('h1', {}, NAME), h('button', { class: 'icon', 'aria-label': t('settings'), onclick: () => this.go('settings') }, icon('gear'))),
      this.warn(),
      texts > 2 && h('input', { type: 'search', placeholder: t('search'), 'aria-label': t('search'), value: this.words, oninput: (e) => { this.words = e.target.value; this.draw(); } }),
      app.items.length ? [out, !list.length && h('p', { class: 'sub mid' }, t('no_match'))] : h('div', { class: 'empty' }, icon('mic', 44), h('h2', {}, t('empty_title')), h('p', { class: 'sub' }, t('empty_body'))),
      h('p', { class: 'sub honest' }, t('honest')),
      h('div', { class: 'dock' },
        h('button', { class: 'side', onclick: () => this.askBring() }, icon('file'), t('bring')),
        h('button', { class: 'rec-button', onclick: () => app.start() }, h('b', {}, icon('mic', 32)), t('start')),
        h('button', { class: 'side', onclick: () => app.phone.open('notes') }, icon('note'), t('notes'))));
  }

  textCard(m) {
    return h('button', { class: 'card item', onclick: () => this.go(`m/${encodeURIComponent(m.id)}`) },
      h('div', {}, h('h3', {}, titleOf(m)), h('div', { class: 'meta' }, [timeOf(m.started_at), peopleOf(m).map((w) => nameOf(m, w)).join(', ')].filter(Boolean).join(' · ')), h('p', { class: 'line' }, m.parts[0]?.text || t('nothing'))), icon('go', 20));
  }

  startCard(x) {
    return h('div', { class: 'card call' },
      h('div', { class: 'bar-line' }, h('h3', {}, t('started_title', { t: timeOf(x.started_at) })), h('button', { class: 'icon', 'aria-label': t('more'), onclick: () => this.startMore(x) }, icon('more'))),
      h('p', { class: 'sub' }, t('started_body')),
      h('div', { class: 'two' }, h('button', { class: 'main soft', onclick: () => this.askBring() }, t('bring')), h('button', { class: 'main soft', onclick: () => this.late() }, t('late'))));
  }

  async startMore(x) {
    if (await choose('', [{ label: t('remove'), value: 1, danger: true }])) this.app.remove(x.id);
  }

  /** 파일 고르기는 손으로 누른 그 순간에만 열립니다. 그래서 창의 버튼이 바로 부릅니다. */
  askBring() {
    sheet((close) => [h('h2', {}, t('bring')), h('p', { class: 'sub' }, t('bring_how')),
      h('button', { class: 'main', onclick: () => { const done = this.app.bring(); close(); return done; } }, icon('file', 20), t('bring_go')),
      h('button', { class: 'main soft', onclick: () => close() }, t('cancel'))], { label: t('bring') });
  }

  async late() {
    if (await ask(t('late'), t('late_body'), t('late_go'))) this.app.start({ log: false });
  }

  // ---------- 회의 하나 ----------

  meeting(id) {
    const m = this.app.find(id);
    if (!m?.parts) { this.route = ['home']; return this.home(); }
    const people = peopleOf(m);
    const hue = (who) => `v${Math.max(0, people.indexOf(who)) % 6}`;
    return h('main', { class: 'view meeting' },
      this.bar(NAME, h('button', { class: 'icon', 'aria-label': t('more'), onclick: () => this.more(m) }, icon('more'))),
      h('div', { class: 'title' }, h('h1', {}, titleOf(m)), h('div', { class: 'meta' }, `${dayOf(m.started_at)} ${timeOf(m.started_at)}`)),
      people.length > 0 && h('div', { class: 'people' }, people.map((w) => h('button', { class: `person ${hue(w)}`, onclick: () => this.rename(m, w) }, h('i'), nameOf(m, w)))),
      h('div', { class: 'talk' }, m.parts.length ? m.parts.map((p) => h('article', { class: hue(p.who) }, p.who && h('b', {}, nameOf(m, p.who)), h('p', {}, p.text))) : h('p', { class: 'sub' }, t('nothing'))),
      h('div', { class: 'foot' }, h('button', { class: 'main soft', onclick: () => this.copy(asText(m), 'copied') }, t('copy_all')),
        h('button', { class: 'main', onclick: () => this.copy(`${t('ask_text')}\n\n---\n\n${asText(m)}`, 'copied_ask') }, t('copy_ask'))));
  }

  async copy(text, done) {
    try {
      await this.app.phone.copy(text);
      this.toast(t(done));
    } catch { this.toast(t('copy_failed')); }
  }

  async rename(m, who) {
    const name = await askText(t('who'), t('who_body'), m.names[who] || '');
    if (name !== null) this.app.edit(m, { names: { ...m.names, [who]: name.trim() } });
  }

  async more(m) {
    const what = await choose('', [{ label: t('rename'), value: 'title' }, { label: t('remove'), value: 'remove', danger: true }]);
    if (what === 'title') {
      const title = await askText(t('rename'), '', titleOf(m));
      if (title !== null) this.app.edit(m, { title: title.trim() });
    }
    if (what === 'remove' && await ask(t('remove'), t('remove_body'), t('remove_go'), { danger: true })) {
      await this.app.remove(m.id);
      this.go('');
      this.toast(t('removed'));
    }
  }

  // ---------- 처음 설정 ----------

  langs = () => h('div', { class: 'seg', role: 'radiogroup', 'aria-label': t('lang') }, LANGS.map(([v, name]) => h('button', { role: 'radio', 'aria-checked': String(v === getLang()), lang: v, onclick: () => this.app.setPrefs({ lang: v }) }, name)));

  setup() {
    const { app } = this;
    const done = { 1: isInstalled() || app.phone.stays, ...app.prefs.steps };
    const next = [1, 2, 3, 4].find((n) => !done[n]);
    const step = (n, ...go) => h('div', { class: `card step ${done[n] ? 'ok' : ''}` }, h('span', { class: 'n' }, done[n] ? icon('check', 18) : n),
      h('div', {}, h('h3', {}, t(`s${n}`)), done[n] ? (n === 1 ? h('p', { class: 'sub' }, t('s1_done')) : h('button', { class: 'sub undo', onclick: () => app.step(n, false) }, t('undo'))) : [h('p', { class: 'sub' }, t(`s${n}_body`)), n === next && go]));
    const button = (words, go, soft) => h('button', { class: `main ${soft ? 'soft' : ''}`, onclick: go }, words);
    return h('main', { class: 'view setup' }, this.bar(t('setup')), this.warn(), this.langs(),
      step(1), step(2, button(t('s2_go'), () => app.step(2))), step(3, button(t('s3_go'), () => app.step(3))),
      step(4, button(t('s4_go'), () => app.start({ trial: true })), button(t('s4_yes'), () => app.step(4), true)),
      !next && h('div', { class: 'card call' }, h('h2', {}, t('setup_done')), h('p', { class: 'sub' }, t('setup_done_body'))),
      button(next ? t('setup_later') : t('setup_end'), () => this.leave(), !!next));
  }

  settings() {
    const { app } = this;
    return h('main', { class: 'view' }, this.bar(t('settings')), this.warn(),
      h('div', { class: 'card' }, h('h3', {}, t('lang')), this.langs()),
      h('div', { class: 'card' }, h('h3', {}, t('where')), h('p', { class: 'sub' }, t('where_body')), h('div', { class: 'two' }, this.open('notes'), this.open('files'))),
      h('button', { class: 'main soft', onclick: () => this.go('setup') }, t('setup')),
      h('button', { class: 'main soft danger', onclick: async () => { if (await ask(t('wipe'), t('wipe_body'), t('remove_go'), { danger: true })) { await app.wipe(); this.toast(t('wiped')); } } }, t('wipe')),
      h('p', { class: 'sub mid' }, t('version', { v: document.querySelector('meta[name=version]')?.content || '0' })));
  }
}
