function OrderSection() {
  return (
    <section className="order-section" id="order">
      <div className="wrapper">
        <div className="order-section__header">
          <h2 className="section-title">Персональный подбор питания</h2>
          <p className="order-section__desc">
            Оставьте заявку — наш специалист свяжется с вами в течение 15 минут и составит индивидуальный план приема добавок под ваши цели.
          </p>
        </div>

        <div className="order-section__card">
          <form className="lead-form" action="#" method="POST">
            <div className="lead-form__row">
              <div className="lead-form__col">
                <label htmlFor="lead-name" className="lead-form__label">
                  Ваше имя <span className="lead-form__star">*</span>
                </label>
                <input type="text" id="lead-name" name="name" className="lead-form__control" placeholder="Иван Петров" required />
              </div>

              <div className="lead-form__col">
                <label htmlFor="lead-phone" className="lead-form__label">
                  Телефон <span className="lead-form__star">*</span>
                </label>
                <input type="tel" id="lead-phone" name="phone" className="lead-form__control" placeholder="+7 (900) 123-45-67" required />
                <span className="lead-form__tip">Формат: +7 или 8 и 10 цифр номера</span>
              </div>
            </div>

            <div className="lead-form__group">
              <label htmlFor="lead-email" className="lead-form__label">
                Электронная почта <span className="lead-form__star">*</span>
              </label>
              <input type="email" id="lead-email" name="email" className="lead-form__control" placeholder="you@example.com" required />
            </div>

            <div className="lead-form__group">
              <label htmlFor="lead-category" className="lead-form__label">
                Основная цель / категория <span className="lead-form__star">*</span>
              </label>
              <select id="lead-category" name="category" className="lead-form__control lead-form__select" required>
                <option value="protein">Сывороточный протеин и набор массы</option>
                <option value="bcaa">BCAA / Аминокислоты для восстановления</option>
                <option value="creatine">Креатин для роста силы</option>
                <option value="vitamins">Спортивные витамины и связки</option>
              </select>
            </div>

            <div className="lead-form__group">
              <label htmlFor="lead-comment" className="lead-form__label">Ваши пожелания или тренировочный стаж</label>
              <textarea
                id="lead-comment"
                name="comment"
                className="lead-form__control lead-form__textarea"
                placeholder="Укажите ваш вид спорта, аллергии или предпочтения по вкусам..."
              ></textarea>
            </div>

            <div className="lead-form__agree">
              <input type="checkbox" id="lead-agree" name="agreement" className="lead-form__checkbox" required defaultChecked />
              <label htmlFor="lead-agree" className="lead-form__agree-label">
                Согласен на <a href="#contacts" className="auth-policy-link">обработку персональных данных</a> в соответствии с политикой конфиденциальности <span className="lead-form__star">*</span>
              </label>
            </div>

            <button type="submit" className="btn btn--accent lead-form__btn">Получить консультацию</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default OrderSection;
