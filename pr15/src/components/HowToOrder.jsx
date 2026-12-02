function HowToOrder() {
  return (
    <section className="order-guide" id="guide">
      <div className="wrapper">
        <h2 className="section-title">Как оформить заказ</h2>

        <div className="order-guide__grid">
          <div className="guide-card">
            <span className="guide-card__num">1</span>
            <h3 className="guide-card__title">Выбор товаров</h3>
            <p className="guide-card__text">
              Ознакомьтесь с ассортиментом в каталоге или оставьте контакты для персонального подбора под ваши тренировки.
            </p>
          </div>

          <div className="guide-card">
            <span className="guide-card__num">2</span>
            <h3 className="guide-card__title">Подтверждение</h3>
            <p className="guide-card__text">
              Наш менеджер свяжется с вами в течение 15 минут, уточнит любимый вкус, объем и согласует адрес доставки.
            </p>
          </div>

          <div className="guide-card">
            <span className="guide-card__num">3</span>
            <h3 className="guide-card__title">Получение</h3>
            <p className="guide-card__text">
              Заберите заказ у курьера или в пункте выдачи с предварительной проверкой целостности упаковки перед оплатой.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowToOrder;
