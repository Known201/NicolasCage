import { pickLang, t } from './i18n.js';
import { parse, sameStart } from './parse.js';

/** 목록과 설정. 녹음, 키, 전사는 모두 단축어가 하고 이 앱은 단축어를 켜기만 합니다. 인터넷으로 보내는 코드는 없습니다. */
export class App extends EventTarget {
  prefs = { id: 'prefs', lang: '', steps: {}, seen: false };
  items = [];
  broken = false;

  constructor(phone, open) {
    super();
    Object.assign(this, { phone, open });
  }

  async init() {
    try {
      this.store = await this.open();
      for (const x of await this.store.all()) {
        if (x.id === 'prefs') Object.assign(this.prefs, x);
        else this.items.push(x);
      }
    } catch (e) {
      console.warn(e?.name);
      this.broken = true; // 저장이 안 돼도 녹음은 시작할 수 있어야 합니다
    }
    pickLang(this.prefs.lang, navigator.language);
  }

  changed() { this.dispatchEvent(new Event('change')); }
  toast(text, action) { this.dispatchEvent(new CustomEvent('toast', { detail: { text, action } })); }

  async save(x) {
    try {
      await this.store.put(x);
    } catch {
      this.broken = true;
      this.changed();
    }
  }

  setPrefs(more) {
    Object.assign(this.prefs, more);
    pickLang(this.prefs.lang, navigator.language);
    this.changed();
    return this.save(this.prefs);
  }

  step(n, on = true) { return this.setPrefs({ steps: { ...this.prefs.steps, [n]: on } }); }

  get list() { return [...this.items].sort((a, b) => b.started_at - a.started_at); }
  find(id) { return this.items.find((x) => x.id === id); }

  /** 단축어로 넘어가지 못했을 때만 부릅니다. */
  stuck(ms, then) {
    let left = false;
    const gone = () => { if (document.visibilityState === 'hidden') left = true; };
    document.addEventListener('visibilitychange', gone);
    setTimeout(() => { if (!left && !this.phone.stays) this.toast(t('no_open'), { label: t('setup'), go: 'setup' }); }, 5000);
    setTimeout(() => {
      document.removeEventListener('visibilitychange', gone);
      if (!left && !this.phone.stays) then?.();
    }, ms);
  }

  /** 한 번 누르면 바로 단축어로 갑니다. 저장은 맡겨만 두고 기다리지 않습니다. */
  start({ trial = false } = {}) {
    const x = { id: `start-${Date.now()}`, kind: 'start', started_at: Math.floor(Date.now() / 1000) };
    this.stuck(30000, () => this.remove(x.id)); // 단축어로 넘어가지 않았으니 녹음도 시작되지 않았습니다
    if (!trial) {
      this.items.push(x);
      this.save(x);
    }
    this.phone.run();
    this.changed();
  }

  finish() {
    this.stuck(6000);
    this.phone.finish();
  }

  async bring() {
    const files = await this.phone.pick();
    if (!files.length) return 0;
    let n = 0;
    for (const f of files) {
      const m = parse(f.name, f.text);
      if (!m) continue;
      const old = this.find(m.id);
      if (old) Object.assign(old, { parts: m.parts }); // 바꿔 둔 제목과 이름은 그대로 둡니다
      else {
        this.items.push(m);
        const start = sameStart(this.items.filter((x) => x.kind === 'start'), m);
        if (start) this.remove(start.id);
      }
      await this.save(old || m);
      n++;
    }
    this.phone.keep?.();
    this.changed();
    this.toast(!n ? t('brought_none') : t(n < files.length ? 'brought_skip' : 'brought', { n, k: files.length - n }));
    return n;
  }

  edit(m, more) {
    Object.assign(m, more);
    this.changed();
    return this.save(m);
  }

  async remove(id) {
    if (!this.find(id)) return;
    this.items = this.items.filter((x) => x.id !== id);
    this.changed();
    await this.store?.remove(id).catch(() => { this.broken = true; });
  }

  async wipe() {
    this.items = [];
    this.changed();
    try {
      await this.store.clear();
      await this.store.put(this.prefs);
    } catch { this.broken = true; }
  }
}
