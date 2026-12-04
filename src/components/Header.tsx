import { NavLink } from 'react-router-dom';


export function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <NavLink to="/" className="header__logo">
          ✨ Мой Вишлист
        </NavLink>

        <nav className="header__nav">
          <NavLink to="/" className="header__link">
            Хочу
          </NavLink>
          <NavLink to="/completed" className="header__link">
            Исполненные
          </NavLink>
          <NavLink to="/add" className="header__btn">
            + Добавить желание
          </NavLink>
        </nav>
      </div>
    </header>
  );
}