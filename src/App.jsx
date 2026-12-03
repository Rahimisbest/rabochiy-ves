// Каркас: какой экран показать по адресу + нижние вкладки.
import { useRoute } from './router.js';
import { useStore } from './store.jsx';
import { Icon } from './icons.jsx';
import { applyUpdate, useUpdateReady } from './pwa.js';
import Today from './screens/Today.jsx';
import Program from './screens/Program.jsx';
import Day from './screens/Day.jsx';
import Body from './screens/Body.jsx';
import Library from './screens/Library.jsx';
import Profile from './screens/Profile.jsx';
import Data from './screens/Data.jsx';
import Install from './screens/Install.jsx';

// Экран → какая вкладка подсвечена
const SCREENS = {
  today: [Today, 'today'],
  install: [Install, 'today'],
  program: [Program, 'program'],
  day: [Day, 'program'],
  body: [Body, 'body'],
  lib: [Library, 'lib'],
  me: [Profile, 'me'],
  data: [Data, 'me'],
};

const TABS = [
  ['today', 'Сегодня'],
  ['program', 'Тренировки'],
  ['body', 'Тело'],
  ['lib', 'Упражнения'],
  ['me', 'Профиль'],
];

export default function App() {
  const { name, param } = useRoute();
  const { ready, error } = useStore();
  const update = useUpdateReady();
  const [Screen, tab] = SCREENS[name] || SCREENS.today;

  return (
    <div className="app">
      {update && (
        <button className="update" onClick={applyUpdate}>
          Есть новая версия · <b>Обновить</b>
        </button>
      )}
      <main>
        {!ready ? null
          : error ? <ErrorBox text={error} />
          : <Screen param={param} />}
      </main>
      <nav className="tabs">
        {TABS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={tab === id ? 'on' : ''} aria-current={tab === id ? 'page' : undefined}>
            <Icon name={id} />
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}

function ErrorBox({ text }) {
  return (
    <div className="box">
      <b>Не получилось открыть данные на телефоне</b>
      <span className="m">
        Так бывает в режиме «Частный доступ» в Safari: там браузер не даёт сохранять данные.
        Открой приложение в обычной вкладке или с главного экрана.
      </span>
      <span className="m">Ошибка: {text}</span>
    </div>
  );
}
