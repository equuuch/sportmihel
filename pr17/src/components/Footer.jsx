function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="wrapper">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <span className="site-footer__brand-title">SportМихэль</span>
            <p className="site-footer__brand-desc">
              Официальный магазин спортивного питания и добавок высшего стандарта качества.
            </p>
          </div>

          <div className="site-footer__contacts">
            <a href="tel:88005553535" className="site-footer__link">8 (800) 555-35-35 (Бесплатно по РФ)</a>
            <a href="mailto:order@sportmihel.ru" className="site-footer__link">order@sportmihel.ru</a>
            <span className="site-footer__desc" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>
              Ежедневно с 09:00 до 21:00
            </span>
          </div>

          <div className="site-footer__nav">
            <ul className="site-footer__menu">
              <li><a href="#catalog" className="site-footer__menu-link">Каталог</a></li>
              <li><a href="#advantages" className="site-footer__menu-link">Преимущества</a></li>
              <li><a href="#gallery" className="site-footer__menu-link">Галерея</a></li>
              <li><a href="#guide" className="site-footer__menu-link">Как заказать</a></li>
              <li><a href="#reviews" className="site-footer__menu-link">Отзывы</a></li>
              <li><a href="#faq" className="site-footer__menu-link">FAQ</a></li>
              <li><a href="#order" className="site-footer__menu-link">Заявка</a></li>
            </ul>
          </div>
        </div>

        <div className="site-footer__copy">
          <p>&copy; 2026 SportМихэль. Все права защищены. Премиальное спортивное питание и добавки.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
