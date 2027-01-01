/** 아이폰 안의 저장 공간(IndexedDB). 열쇠 하나에 값 하나. 답이 없으면 기다리다 포기합니다. */
const LIMIT = 8000;
const within = (p) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new DOMException('', 'TimeoutError')), LIMIT))]);

export class Store {
  static open(name = 'nicolascage') {
    return within(new Promise((ok, no) => {
      const r = indexedDB.open(name, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('all');
      r.onsuccess = () => {
        r.result.onversionchange = () => r.result.close();
        ok(Object.assign(new Store(), { db: r.result }));
      };
      r.onerror = () => no(r.error);
    }));
  }

  run(mode, work) {
    return within(new Promise((ok, no) => {
      const tx = this.db.transaction('all', mode);
      const r = work(tx.objectStore('all'));
      tx.oncomplete = () => ok(r?.result);
      tx.onabort = tx.onerror = () => no(tx.error || new DOMException('', 'AbortError'));
    }));
  }

  all = () => this.run('readonly', (s) => s.getAll());
  put = (value) => this.run('readwrite', (s) => s.put(value, value.id));
  remove = (id) => this.run('readwrite', (s) => s.delete(id));
  clear = () => this.run('readwrite', (s) => s.clear());
}
