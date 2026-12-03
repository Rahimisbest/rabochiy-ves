// Стартовые данные: твоя программа (4 дня), чтобы приложение не было пустым.
// Кладутся в базу один раз, при первом запуске. Потом ты сможешь их менять (шаг 4).
import { getSetting, putMany, setSetting } from './db.js';

// weekday: 1 = понедельник … 7 = воскресенье
// color: цвета дней как у олимпийских блинов (25 красный, 20 синий, 15 жёлтый, 10 зелёный)
// В упражнении: sets — подходов, lo–hi — диапазон повторов, note — пометка,
// or — «одно из двух» (сделать любое).
const ex = (name, sets = 3, lo = 8, hi = 12, extra = {}) => ({ name, sets, lo, hi, ...extra });

export const SEED_DAYS = [
  {
    id: 'sh', name: 'Плечи', weekday: 1, color: 'yel', order: 1,
    items: [
      ex('Махи в стороны'),
      ex('Развод в стороны сидя'),
      ex('Жим для плеч'),
      ex('Махи на заднюю дельту'),
    ],
  },
  {
    id: 'bk', name: 'Спина + бицепс', weekday: 3, color: 'blue', order: 2,
    items: [
      ex('Тяга вертикального блока'),
      ex('Тяга горизонтального блока'),
      ex('Бицепс на скамье Скотта'),
      ex('Бицепс лёжа с гантелями'),
      ex('Молоточки'),
    ],
  },
  {
    id: 'lg', name: 'Ноги', weekday: 4, color: 'grn', order: 3,
    items: [
      ex('Приседания', 3, 8, 12, { note: 'в маятнике' }),
      ex('Сгибание ног в тренажере'),
      ex('Разгибание ног в тренажере'),
      ex('Икроножные сидя'),
    ],
  },
  {
    id: 'ch', name: 'Грудь + трицепс', weekday: 6, color: 'red', order: 4,
    items: [
      ex('Жим штанги лежа', 3, 8, 10),
      ex('Жим гантелей под углом', 3, 8, 12, { note: '30°' }),
      ex('Сведения рук (бабочка)', 3, 10, 12, { machine: true }),
      ex('Брусья', 3, 8, 10, { note: 'узкий хват', mode: 'assist' }),
      ex('Разгибание рук в кроссовере', 3, 10, 12, { machine: true, or: ['Разгибание рук в кроссовере', 'Французский жим лёжа'] }),
    ],
  },
];

export async function seedOnce() {
  if (await getSetting('seeded', false)) return false;
  await putMany('days', SEED_DAYS);
  await setSetting('seeded', true);
  await setSetting('createdAt', new Date().toISOString());
  return true;
}
