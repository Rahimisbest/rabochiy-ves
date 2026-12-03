// Один день программы: список упражнений.
import { useStore } from '../store.jsx';
import { WD_FULL } from '../util.js';
import { back } from '../router.js';

export default function Day({ param }) {
  const { days } = useStore();
  const day = days.find((d) => d.id === param);
  if (!day) return <><BackBtn /><p>Такого дня нет.</p></>;

  return (
    <>
      <BackBtn />
      <div className="col">
        <span className="m cap">{WD_FULL[day.weekday]}</span>
        <h1 className="t1 r" style={{ justifyContent: 'flex-start' }}>
          <span className="plate" style={{ background: `var(--${day.color})` }} />{day.name}
        </h1>
      </div>
      <ol className="list">
        {day.items.map((x, i) => (
          <li key={i}>
            <span className="col">
              <b>{x.or ? x.or.join(' или ') : x.name}</b>
              {x.note && <span className="m">{x.note}</span>}
            </span>
            <span className="num">{x.sets}×{x.lo}–{x.hi}</span>
          </li>
        ))}
      </ol>
      <button className="btn" disabled>Начать тренировку</button>
      <p className="m center">Запись подходов появится на следующем шаге</p>
    </>
  );
}

const BackBtn = () => <button className="back" onClick={() => back('program')}>‹ Назад</button>;
