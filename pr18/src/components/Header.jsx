import { useState } from 'react';

function Header({
  currentUser,
  onOpenAuth,
  onToggleAdmin,
  isAdminOpen,
  cartCount = 0,
  onOpenCart,
  theme,
  onToggleTheme
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
            onClick={onToggleTheme}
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

          <button
            type="button"
            className={`nav-burger ${mobileMenuOpen ? 'is-active' : ''}`}
            aria-label="Открыть мобильное меню"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="nav-burger__line"></span>
            <span className="nav-burger__line"></span>
            <span className="nav-burger__line"></span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="nav-drawer is-open">
          <div className="nav-drawer__overlay" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="nav-drawer__panel">
            <ul className="nav-drawer__menu">
              <li><a href="#catalog" className="nav-drawer__link" onClick={() => setMobileMenuOpen(false)}>Ассортимент</a></li>
              <li><a href="#advantages" className="nav-drawer__link" onClick={() => setMobileMenuOpen(false)}>Преимущества</a></li>
              <li><a href="#gallery" className="nav-drawer__link" onClick={() => setMobileMenuOpen(false)}>Галерея</a></li>
              <li><a href="#guide" className="nav-drawer__link" onClick={() => setMobileMenuOpen(false)}>Как заказать</a></li>
              <li><a href="#reviews" className="nav-drawer__link" onClick={() => setMobileMenuOpen(false)}>Отзывы</a></li>
              <li><a href="#faq" className="nav-drawer__link" onClick={() => setMobileMenuOpen(false)}>FAQ</a></li>
              <li><a href="#order" className="nav-drawer__link" onClick={() => setMobileMenuOpen(false)}>Заявка</a></li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
