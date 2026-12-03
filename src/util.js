// Мелкие помощники: дни недели, склонения, проверки устройства.

export const WD_SHORT = ['', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
export const WD_FULL = ['', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];
export const WD_ON = ['', 'в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу', 'в субботу', 'в воскресенье'];

// В JS неделя начинается с воскресенья (0). Переводим в 1 = ПН … 7 = ВС
export const isoWeekday = (d = new Date()) => (d.getDay() + 6) % 7 + 1;

// Понедельник текущей недели и 7 дат от него
export function weekDates(d = new Date()) {
  const mon = new Date(d);
  mon.setHours(0, 0, 0, 0);
  mon.setDate(mon.getDate() - (isoWeekday(d) - 1));
  return Array.from({ length: 7 }, (_, i) => {
    const x = new Date(mon);
    x.setDate(mon.getDate() + i);
    return x;
  });
}

// 1 упражнение, 2 упражнения, 5 упражнений
export function plural(n, one, few, many) {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  if (b === 1) return one;
  return many;
}

// Следующий день программы, начиная с сегодня
export function nextDay(days, today = isoWeekday()) {
  if (!days.length) return null;
  for (let k = 0; k < 7; k++) {
    const wd = (today - 1 + k) % 7 + 1;
    const d = days.find((x) => x.weekday === wd);
    if (d) return { day: d, inDays: k };
  }
  return null;
}

// Открыто как приложение с главного экрана (а не во вкладке Safari)
export const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;

export const isIOS = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
