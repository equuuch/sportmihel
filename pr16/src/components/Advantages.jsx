function Advantages() {
  return (
    <section className="advantages" id="advantages">
      <div className="wrapper">
        <h2 className="section-title">Почему выбирают SportМихэль</h2>

        <div className="advantages__grid">
          <article className="advantage-card">
            <div className="advantage-card__icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
              </svg>
            </div>
            <h3 className="advantage-card__title">100% Оригинал</h3>
            <p className="advantage-card__text">
              Прямые поставки от официальных дистрибьюторов. Каждая банка имеет защитные пломбы, голограммы и подтвержденную декларацию соответствия.
            </p>
          </article>

          <article className="advantage-card">
            <div className="advantage-card__icon">
              <svg viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
              </svg>
            </div>
            <h3 className="advantage-card__title">Чистый состав</h3>
            <p className="advantage-card__text">
              Никаких скрытых примесей и сомнительных компонентов. Только честная концентрация белка, аминокислот и натуральные ароматизаторы.
            </p>
          </article>

          <article className="advantage-card">
            <div className="advantage-card__icon">
              <svg viewBox="0 0 24 24">
                <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
              </svg>
            </div>
            <h3 className="advantage-card__title">Быстрая доставка</h3>
            <p className="advantage-card__text">
              Отправка заказа день в день. Доставка курьером до двери за 1–3 дня или в удобные постаматы и пункты выдачи по всей России.
            </p>
          </article>

          <article className="advantage-card">
            <div className="advantage-card__icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z" />
              </svg>
            </div>
            <h3 className="advantage-card__title">Подбор под цели</h3>
            <p className="advantage-card__text">
              Бесплатная консультация опытного нутрициолога. Составим персональный стек добавок под набор массы, сушку или выносливость.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Advantages;
