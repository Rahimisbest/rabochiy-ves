// Хранилище на телефоне. IndexedDB — встроенная в браузер база данных:
// данные лежат на самом iPhone и не пропадают при закрытии приложения.
//
// Таблицы (в IndexedDB они называются «хранилища»):
//   days      — мои дни: название, день недели, цвет, список упражнений
//   sessions  — прошедшие тренировки с подходами (шаг 4)
//   body      — вес тела и замеры (шаг 7)
//   gyms      — залы и настройки тренажёров (шаг 7)
//   settings  — разные настройки: ключ → значение

const DB_NAME = 'rabochiy-ves';
const DB_VERSION = 1;
export const STORES = ['days', 'sessions', 'body', 'gyms', 'settings'];

let opening;

export function openDB() {
  if (!opening) {
    opening = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      // Вызывается один раз при первом запуске (и при смене DB_VERSION в будущем)
      req.onupgradeneeded = () => {
        const db = req.result;
        db.createObjectStore('days', { keyPath: 'id' });
        db.createObjectStore('sessions', { keyPath: 'id' }).createIndex('byDate', 'date');
        db.createObjectStore('body', { keyPath: 'id' }).createIndex('byDate', 'date');
        db.createObjectStore('gyms', { keyPath: 'id' });
        db.createObjectStore('settings', { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return opening;
}

// Общая обёртка: открыть транзакцию, сделать действие, дождаться записи на диск
async function run(store, mode, action) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode);
    let result;
    const req = action(tx.objectStore(store));
    if (req) req.onsuccess = () => { result = req.result; };
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export const getAll = (store) => run(store, 'readonly', (s) => s.getAll());
export const get = (store, key) => run(store, 'readonly', (s) => s.get(key));
export const put = (store, value) => run(store, 'readwrite', (s) => s.put(value));
export const remove = (store, key) => run(store, 'readwrite', (s) => s.delete(key));
export const count = (store) => run(store, 'readonly', (s) => s.count());

// Записать много сразу (одна транзакция — либо всё, либо ничего)
export const putMany = (store, values) =>
  run(store, 'readwrite', (s) => { values.forEach((v) => s.put(v)); });

export async function getSetting(key, fallback) {
  const row = await get('settings', key);
  return row ? row.value : fallback;
}
export const setSetting = (key, value) => put('settings', { key, value });

// Короткий уникальный id для новых записей
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// Просим браузер не удалять наши данные, когда на телефоне мало места
export async function askPersist() {
  try {
    if (!navigator.storage?.persist) return false;
    if (await navigator.storage.persisted()) return true;
    return await navigator.storage.persist();
  } catch { return false; }
}

export async function storageInfo() {
  const info = { persisted: false, usedKB: null };
  try {
    if (navigator.storage?.persisted) info.persisted = await navigator.storage.persisted();
    if (navigator.storage?.estimate) {
      const e = await navigator.storage.estimate();
      info.usedKB = Math.round((e.usage || 0) / 1024);
    }
  } catch { /* браузер не поддерживает — не страшно */ }
  return info;
}
