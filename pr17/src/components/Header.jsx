import { useEffect, useState } from 'react';

function Header({ currentUser, onOpenAuth, onToggleAdmin, isAdminOpen, cartCount = 0, onOpenCart }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('sportmihel_theme') || 'light');

  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    localStorage.setItem('sportmihel_theme', theme);
  }, [theme]);
  return (
    <header className="page-header">
      <div className="wrapper page-header__inner">
        <div className="page-header__logo">
          <a href="#hero" className="page-header__logo-link" onClick={() => isAdminOpen && onToggleAdmin(false)}>
            <span className="logo-accent">Sport</span>Михэль
          </a>
        </div>

        <nav className="nav" id="mainNav" aria-label="Навигация по сайту">
          <ul className="nav__list">
            <li className="nav__item"><a href="#catalog" className="nav__link">Ассортимент</a></li>
            <li className="nav__item"><a href="#advantages" className="nav__link">Преимущества</a></li>
            <li className="nav__item"><a href="#gallery" className="nav__link">Галерея</a></li>
            <li className="nav__item"><a href="#guide" className="nav__link">Как заказать</a></li>
            <li className="nav__item"><a href="#reviews" className="nav__link">Отзывы</a></li>
            <li className="nav__item"><a href="#faq" className="nav__link">FAQ</a></li>
            <li className="nav__item"><a href="#order" className="nav__link">Заявка</a></li>
          </ul>
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="theme-switch-btn"
            id="themeSwitch"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            aria-label="Сменить тему оформления"
            title="Сменить тему"
          >
            <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
          </button>

          <button
            type="button"
            className="auth-header-link"
            onClick={onOpenCart}
          >
            <span>🛒</span>
            <span>Корзина ({cartCount})</span>
          </button>

          <button
            type="button"
            className="auth-header-link"
            onClick={onOpenAuth}
          >
            <span>👤</span>
            <span>{currentUser ? currentUser.name : 'Войти'}</span>
          </button>

          {currentUser?.role === 'admin' && (
            <button
              type="button"
              className="btn btn--outline"
              style={{ padding: '8px 14px', fontSize: '0.85rem' }}
              onClick={() => onToggleAdmin(!isAdminOpen)}
            >
              {isAdminOpen ? 'На сайт' : 'Админка'}
            </button>
          )}

          <a href="#order" className="btn btn--accent header-cta-btn">Консультация</a>
        </div>
      </div>
    </header>
  );
}

export default Header;
