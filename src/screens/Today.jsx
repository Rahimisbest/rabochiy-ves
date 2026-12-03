// Главный экран: неделя и какая тренировка сегодня.
import { useStore } from '../store.jsx';
import { WD_SHORT, WD_ON, isoWeekday, weekDates, nextDay, plural, isStandalone } from '../util.js';
import { Icon } from '../icons.jsx';

export default function Today() {
  const { days } = useStore();
  const now = new Date();
  const wdNow = isoWeekday(now);
  const dates = weekDates(now);
  const next = nextDay(days, wdNow);
  const dateStr = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <>
      <div className="col">
        <span className="m cap">{dateStr}</span>
        <h1 className="t1">{next?.inDays === 0 ? 'Сегодня тренировка' : 'Сегодня отдых'}</h1>
      </div>

      <div className="week" aria-label="Эта неделя">
        {dates.map((d, i) => {
          const wd = i + 1;
          const day = days.find((x) => x.weekday === wd);
          const isNow = wd === wdNow;
          return (
            <a key={wd} href={day ? `#day-${day.id}` : undefined} className={isNow ? 'now' : ''}>
              <span className="m small">{WD_SHORT[wd]}</span>
              <span className="d" style={day ? { background: `var(--${day.color}s)`, color: `var(--${day.color})` } : undefined}>
                {d.getDate()}
              </span>
            </a>
          );
        })}
      </div>

      {next ? <NextCard next={next} /> : (
        <a className="card" href="#program">
          <span className="col"><b>Программы пока нет</b><span className="m">Добавь дни тренировок</span></span>
          <span className="m">›</span>
        </a>
      )}

      {!isStandalone() && (
        <a className="card" href="#install">
          <span className="r" style={{ justifyContent: 'flex-start' }}>
            <Icon name="share" />
            <span className="col"><b>Добавь на главный экран</b><span className="m">Будет открываться как приложение и работать без интернета</span></span>
          </span>
          <span className="m">›</span>
        </a>
      )}
    </>
  );
}

function NextCard({ next }) {
  const { day, inDays } = next;
  const when = inDays === 0 ? 'Сегодня' : inDays === 1 ? 'Завтра' : `Через ${inDays} ${plural(inDays, 'день', 'дня', 'дней')}, ${WD_ON[day.weekday]}`;
  const n = day.items.length;
  return (
    <a className="hero" href={`#day-${day.id}`} style={{ background: `var(--${day.color}s)` }}>
      <span className="r">
        <span className="tag" style={{ background: 'var(--sf)', color: `var(--${day.color})` }}>{when}</span>
        <span className="plate" style={{ background: `var(--${day.color})` }} />
      </span>
      <span className="t1">{day.name}</span>
      <span className="m">{n} {plural(n, 'упражнение', 'упражнения', 'упражнений')}: {day.items.slice(0, 3).map((x) => x.name).join(', ')}{n > 3 ? '…' : ''}</span>
    </a>
  );
}
