// Вкладка «Профиль»
export default function Profile() {
  return (
    <>
      <h1 className="t1">Профиль</h1>
      <a className="card" href="#data">
        <span className="col"><b>Данные на телефоне</b><span className="m">Где хранятся, работает ли без интернета</span></span>
        <span className="m">›</span>
      </a>
      <a className="card" href="#install">
        <span className="col"><b>Установка на iPhone</b><span className="m">Как добавить на главный экран</span></span>
        <span className="m">›</span>
      </a>
      <div className="box">
        <b>Скоро здесь</b>
        <span className="m">Мои залы и настройки тренажёров, вес тела, сохранение данных в файл и перенос на другой телефон.</span>
      </div>
    </>
  );
}
