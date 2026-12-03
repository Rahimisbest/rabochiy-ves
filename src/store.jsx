// Общее состояние приложения: загружаем данные из базы один раз
// и раздаём всем экранам. Экран меняет данные через функции отсюда,
// а они сразу пишут в базу на телефоне.
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as db from './db.js';
import { seedOnce } from './seed.js';

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState({ ready: false, error: null, days: [] });

  const reload = useCallback(async () => {
    const days = await db.getAll('days');
    days.sort((a, b) => a.weekday - b.weekday || a.order - b.order);
    setState({ ready: true, error: null, days });
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await db.openDB();
        await seedOnce();
        await db.setSetting('opens', (await db.getSetting('opens', 0)) + 1);
        await reload();
        db.askPersist();
      } catch (e) {
        setState({ ready: true, error: String(e?.message || e), days: [] });
      }
    })();
  }, [reload]);

  const saveDay = useCallback(async (day) => { await db.put('days', day); await reload(); }, [reload]);

  return <Ctx.Provider value={{ ...state, reload, saveDay }}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
