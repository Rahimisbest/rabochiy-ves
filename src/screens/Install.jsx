// Инструкция: как поставить приложение на главный экран iPhone.
import { Icon } from '../icons.jsx';
import { back } from '../router.js';
import { isIOS, isStandalone } from '../util.js';

export default function Install() {
  return (
    <>
      <button className="back" onClick={() => back('today')}>‹ Назад</button>
      <h1 className="t1">Добавь на главный экран</h1>
      {isStandalone() ? (
        <div className="box"><b>Уже готово</b><span className="m">Приложение открыто с главного экрана.</span></div>
      ) : (
        <>
          <ol className="steps">
            <li>Открой эту страницу в <b>Safari</b>{isIOS() ? '' : ' на iPhone'}.</li>
            <li>Нажми <b>Поделиться</b> <span className="ico"><Icon name="share" size={18} /></span> внизу экрана (на новых iOS он может быть в меню «⋯»).</li>
            <li>Пролистай вниз и выбери <b>На экран «Домой»</b>.</li>
            <li>Нажми <b>Добавить</b>. Появится иконка с красным блином.</li>
          </ol>
          <div className="box">
            <b>Почему это важно</b>
            <span className="m">С главного экрана приложение открывается на весь экран, работает без интернета, и Safari не удаляет его данные, если ты долго им не пользуешься.</span>
          </div>
        </>
      )}
    </>
  );
}
