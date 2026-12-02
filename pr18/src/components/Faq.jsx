import { useState } from 'react';

const FAQ_ITEMS = [
  {
    q: 'Как выбрать подходящий тип протеина?',
    a: 'Для приема сразу после силовой тренировки идеален сывороточный концентрат (WPC) или изолят (WPI) с высокой скоростью усвоения (20–40 минут). Для поддержания мышц ночью рекомендуется мицеллярный казеин.'
  },
  {
    q: 'Как работает доставка и возможна ли оплата при получении?',
    a: 'Мы доставляем курьером до двери и в пункты выдачи СДЭК и Boxberry по всей России за 1–3 рабочих дня. Вы можете проверить целостность упаковки перед оплатой заказа при получении.'
  },
  {
    q: 'Вся ли продукция в магазине сертифицирована?',
    a: 'Да, абсолютно все позиции имеют свидетельства о государственной регистрации (СГР), декларации соответствия ЕАС и сертификаты независимых лабораторных испытаний.'
  }
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section" id="faq">
      <div className="wrapper">
        <h2 className="section-title">Часто задаваемые вопросы</h2>
        <div className="faq-container" id="faqList">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={`faq-card ${isOpen ? 'is-open' : ''}`}>
                <button
                  className="faq-card__header"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-card__chevron">{isOpen ? '▲' : '▼'}</span>
                </button>
                {isOpen && (
                  <div className="faq-card__body" style={{ display: 'block' }}>
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Faq;
