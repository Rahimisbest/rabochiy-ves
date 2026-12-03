// «Данные на телефоне»: проверка, что хранилище и офлайн работают.
import { useEffect, useState } from 'react';
import { useStore } from '../store.jsx';
import { count, getSetting, storageInfo, STORES } from '../db.js';
import { offlineReady } from '../pwa.js';
import { isStandalone } from '../util.js';
import { back } from '../router.js';

const NAMES = { days: 'Дни', sessions: 'Тренировки', body: 'Замеры', gyms: 'Залы', settings: 'Настройки' };

export default function Data() {
  const { days } = useStore();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    (async () => {
      const counts = {};
      for (const s of STORES) counts[s] = await count(s);
      setInfo({
        counts,
        storage: await storageInfo(),
        opens: await getSetting('opens', 0),
        createdAt: await getSetting('createdAt', null),
      });
    })();
  }, [days]);

  const version = document.querySelector('meta[name="app-version"]')?.content;

  return (
    <>
      <button className="back" onClick={() => back('me')}>‹ Назад</button>
      <h1 className="t1">Данные на телефоне</h1>
      <p className="m">Всё хранится только на этом телефоне, в памяти браузера. Сервера нет, никто кроме тебя эти данные не видит.</p>
      {info && (
        <>
          <dl className="kv">
            <Row k="Работает без интернета" v={offlineReady() ? 'да' : 'ещё нет — открой приложение ещё раз'} ok={offlineReady()} />
            <Row k="Открыто с главного экрана" v={isStandalone() ? 'да' : 'нет, во вкладке браузера'} ok={isStandalone()} />
            <Row k="Защита от удаления" v={info.storage.persisted ? 'включена' : 'не включена'} ok={info.storage.persisted} />
            <Row k="Занято места" v={info.storage.usedKB == null ? '—' : `${info.storage.usedKB} КБ`} />
            <Row k="Сколько раз открыто" v={info.opens} />
            <Row k="Первый запуск" v={info.createdAt ? new Date(info.createdAt).toLocaleDateString('ru-RU') : '—'} />
            <Row k="Версия" v={version || '—'} />
          </dl>
          <div className="lbl">Записей</div>
          <dl className="kv">
            {STORES.map((s) => <Row key={s} k={NAMES[s]} v={info.counts[s]} />)}
          </dl>
          <p className="m">«Сколько раз открыто» — простая проверка: закрой приложение, открой снова. Если число выросло, данные сохраняются.</p>
        </>
      )}
    </>
  );
}

function Row({ k, v, ok }) {
  return (
    <div className="r">
      <dt>{k}</dt>
      <dd className={ok === true ? 'ok' : ok === false ? 'warn' : ''}>{v}</dd>
    </div>
  );
}
