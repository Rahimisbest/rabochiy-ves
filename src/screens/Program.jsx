// Вкладка «Тренировки»: мои дни.
import { useStore } from '../store.jsx';
import { WD_SHORT, plural } from '../util.js';

export default function Program() {
  const { days } = useStore();
  return (
    <>
      <h1 className="t1">Мои дни</h1>
      {days.map((d) => (
        <a key={d.id} className="card" href={`#day-${d.id}`}>
          <span className="r" style={{ justifyContent: 'flex-start' }}>
            <span className="plate" style={{ background: `var(--${d.color})` }} />
            <span className="col">
              <b>{d.name}</b>
              <span className="m">{WD_SHORT[d.weekday]} · {d.items.length} {plural(d.items.length, 'упражнение', 'упражнения', 'упражнений')}</span>
            </span>
          </span>
          <span className="m">›</span>
        </a>
      ))}
      <p className="m">Редактирование дней и запись тренировки — следующий шаг.</p>
    </>
  );
}
