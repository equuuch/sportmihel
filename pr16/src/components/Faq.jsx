function Faq() {
  return (
    <section className="faq-section" id="faq">
      <div className="wrapper">
        <h2 className="section-title">Часто задаваемые вопросы</h2>
        <div className="faq-container" id="faqList">
          <div className="faq-card">
            <button className="faq-card__header" type="button" aria-expanded="false">
              <span>Как выбрать подходящий тип протеина?</span>
              <span className="faq-card__chevron">&#9660;</span>
            </button>
            <div className="faq-card__body">
              <p>
                Для приема сразу после силовой тренировки идеален сывороточный концентрат (WPC) или изолят (WPI) с высокой скоростью усвоения (20–40 минут). Для поддержания мышц ночью или при длительных перерывах между приемами пищи рекомендуется мицеллярный казеин медленного высвобождения.
              </p>
            </div>
          </div>

          <div className="faq-card">
            <button className="faq-card__header" type="button" aria-expanded="false">
              <span>Как работает доставка и возможна ли оплата при получении?</span>
              <span className="faq-card__chevron">&#9660;</span>
            </button>
            <div className="faq-card__body">
              <p>
                Мы доставляем курьером до двери и в пункты выдачи СДЭК и Boxberry по всей России за 1–3 рабочих дня. Вы можете проверить целостность упаковки и срок годности перед оплатой заказа при получении.
              </p>
            </div>
          </div>

          <div className="faq-card">
            <button className="faq-card__header" type="button" aria-expanded="false">
              <span>Вся ли продукция в магазине сертифицирована?</span>
              <span className="faq-card__chevron">&#9660;</span>
            </button>
            <div className="faq-card__body">
              <p>
                Да, абсолютно все позиции имеют государственные свидетельства о государственной регистрации (СГР), декларации соответствия ЕАС и сертификаты независимых лабораторных испытаний на отсутствие допинга.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
