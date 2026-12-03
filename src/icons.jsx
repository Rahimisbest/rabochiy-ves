// Иконки вкладок (те же, что в прототипе)
const P = {
  today: <path d="M4 10.5 12 4l8 6.5V20H4z" />,
  program: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></>,
  body: <><circle cx="12" cy="5" r="2.5" /><path d="M12 8v6M7 10l5-2 5 2M9.5 21l2.5-7 2.5 7" /></>,
  lib: <><rect x="3.5" y="5" width="17" height="13" rx="2.5" /><path d="m10.5 9 4 2.5-4 2.5z" /></>,
  me: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5" /></>,
  share: <><path d="M12 15V4M8 8l4-4 4 4" /><path d="M6 11H5v9h14v-9h-1" /></>,
};

export function Icon({ name, size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name]}
    </svg>
  );
}
