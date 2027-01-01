import { App } from './app.js';
import { phone } from './phone.js';
import { Store } from './store.js';
import { Views } from './views.js';

const app = new App(phone, () => Store.open());
await app.init();
new Views(app, document.getElementById('app'));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch((e) => console.warn(e?.name));
