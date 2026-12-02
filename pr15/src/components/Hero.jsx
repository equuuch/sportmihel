function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="wrapper hero-section__inner">
        <div className="hero-section__info">
          <h1 className="hero-section__title">
            Спортивное питание,<br />которому доверяют
          </h1>
          <p className="hero-section__subtitle">
            Сертифицированный протеин, чистые аминокислоты, микронизированный креатин и мультивитаминные комплексы. Подберем оптимальный рацион под ваши тренировочные цели.
          </p>
          <div className="hero-section__btns">
            <a href="#catalog" className="btn btn--accent hero-section__btn">Выбрать в каталоге</a>
            <a
              href="#order"
              className="btn btn--outline"
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.4)'
              }}
            >
              Бесплатная консультация
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
