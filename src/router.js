// Навигация по адресу после «#»: #today, #program, #day-ch …
// Так кнопка «назад» и жесты iPhone работают сами, а сервер не нужен.
import { useEffect, useState } from 'react';

const read = () => decodeURIComponent(location.hash.slice(1)) || 'today';

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  // 'day-ch' → { name: 'day', param: 'ch' }
  const [name, ...rest] = route.split('-');
  return { route, name, param: rest.join('-') };
}

export const go = (to) => { location.hash = to; };
export const back = (fallback = 'today') => {
  if (history.length > 1) history.back(); else go(fallback);
};
