// Подключение service worker и обновления.
// Когда я выкладываю новую версию, телефон скачивает её в фоне,
// а приложение показывает плашку «Есть обновление» — по нажатию перезапускается.
import { useEffect, useState } from 'react';

let waiting = null;
const listeners = new Set();
const notify = () => listeners.forEach((f) => f(!!waiting));

export function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      const track = (w) => {
        w.addEventListener('statechange', () => {
          // Новая версия установлена, а старая ещё работает → предложить обновиться
          if (w.state === 'installed' && navigator.serviceWorker.controller) { waiting = w; notify(); }
        });
      };
      if (reg.waiting && navigator.serviceWorker.controller) { waiting = reg.waiting; notify(); }
      reg.addEventListener('updatefound', () => reg.installing && track(reg.installing));
      // Проверять обновления, когда приложение снова открыли
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
    } catch { /* без офлайна приложение всё равно работает */ }
  });
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded) return;
    reloaded = true;
    location.reload();
  });
}

export function applyUpdate() {
  waiting?.postMessage('skip-waiting');
}

export function useUpdateReady() {
  const [ready, setReady] = useState(!!waiting);
  useEffect(() => { listeners.add(setReady); return () => listeners.delete(setReady); }, []);
  return ready;
}

export const offlineReady = () => !!navigator.serviceWorker?.controller;
