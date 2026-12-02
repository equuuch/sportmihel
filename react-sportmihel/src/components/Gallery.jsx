function Gallery() {
  return (
    <section className="gallery-view" id="gallery">
      <div className="wrapper">
        <div className="section-header text-center" style={{ marginBottom: '36px', textAlign: 'center' }}>
          <span
            className="section-tag"
            style={{
              display: 'inline-block',
              padding: '4px 12px',
              background: 'rgba(30, 58, 138, 0.08)',
              color: 'var(--color-primary)',
              fontWeight: 700,
              fontSize: '0.82rem',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: '8px'
            }}
          >
            Флагманская линейка
          </span>
          <h2 className="section-title" style={{ marginBottom: '10px' }}>Интерактивная витрина продуктов</h2>
          <p style={{ color: 'var(--color-muted)', maxWidth: '620px', margin: '0 auto', fontSize: '0.95rem' }}>
            Выберите продукт из списка ниже, чтобы ознакомиться с нутриентным профилем, чистым составом и актуальной стоимостью
          </p>
        </div>

        <div className="gallery-view__showcase">
          <div className="gallery-view__stage">
            <div className="gallery-view__visual">
              <span className="gallery-view__badge" id="activeGalleryBadge">⭐ Бестселлер</span>
              <div className="gallery-view__image-box">
                <img id="activeGalleryImage" src="/img/protein.svg" alt="Протеин" className="gallery-view__current-img" />
              </div>
            </div>

            <div className="gallery-view__details">
              <span className="gallery-view__category" id="activeGalleryCategory">Сывороточный протеин</span>
              <h3 className="gallery-view__name" id="activeGalleryTitle">Сывороточный протеин 100% Gold Whey</h3>
              <p className="gallery-view__desc" id="activeGalleryDesc">
                Высокоочищенная белковая матрица с быстрой кинетикой усвоения. Способствует эффективному росту сухой мышечной массы, снижает катаболизм и ускоряет регенерацию мышечных волокон после интенсивных тренировок.
              </p>

              <div className="gallery-view__specs">
                <div className="gallery-view__spec-item">
                  <span className="gallery-view__spec-value" id="specMihelVal1">25 г</span>
                  <span className="gallery-view__spec-label" id="specMihelLbl1">Белок на порцию</span>
                </div>
                <div className="gallery-view__spec-item">
                  <span className="gallery-view__spec-value" id="specMihelVal2">5.5 г</span>
                  <span className="gallery-view__spec-label" id="specMihelLbl2">BCAA аминокислоты</span>
                </div>
                <div className="gallery-view__spec-item">
                  <span className="gallery-view__spec-value" id="specMihelVal3">1.2 г</span>
                  <span className="gallery-view__spec-label" id="specMihelLbl3">Углеводы</span>
                </div>
                <div className="gallery-view__spec-item">
                  <span className="gallery-view__spec-value" id="specMihelVal4">32</span>
                  <span className="gallery-view__spec-label" id="specMihelLbl4">Порции в банке</span>
                </div>
              </div>

              <div className="gallery-view__actions">
                <div className="gallery-view__price-wrap">
                  <span className="gallery-view__price" id="activeGalleryPrice">3 190 ₽</span>
                  <span className="gallery-view__old-price" id="activeGalleryOldPrice">3 800 ₽</span>
                </div>
                <a href="#order" className="btn btn--accent gallery-view__order-btn" id="activeGalleryOrderBtn">
                  Заказать этот продукт &rarr;
                </a>
              </div>
            </div>
          </div>

          <div className="gallery-view__tabs" id="thumbGalleryContainer">
            <button className="gallery-view__tab is-selected" type="button">
              <div className="gallery-view__tab-icon">
                <img src="/img/protein.svg" alt="Протеин" />
              </div>
              <div className="gallery-view__tab-meta">
                <span className="gallery-view__tab-type">Протеин</span>
                <span className="gallery-view__tab-name">100% Gold Whey</span>
                <span className="gallery-view__tab-cost">3 190 ₽</span>
              </div>
            </button>

            <button className="gallery-view__tab" type="button">
              <div className="gallery-view__tab-icon">
                <img src="/img/bcaa.svg" alt="BCAA" />
              </div>
              <div className="gallery-view__tab-meta">
                <span className="gallery-view__tab-type">BCAA 8:1:1</span>
                <span className="gallery-view__tab-name">BCAA Recovery</span>
                <span className="gallery-view__tab-cost">1 890 ₽</span>
              </div>
            </button>

            <button className="gallery-view__tab" type="button">
              <div className="gallery-view__tab-icon">
                <img src="/img/creatine.svg" alt="Креатин" />
              </div>
              <div className="gallery-view__tab-meta">
                <span className="gallery-view__tab-type">Креатин</span>
                <span className="gallery-view__tab-name">UltraPure 300g</span>
                <span className="gallery-view__tab-cost">1 390 ₽</span>
              </div>
            </button>

            <button className="gallery-view__tab" type="button">
              <div className="gallery-view__tab-icon">
                <img src="/img/vitamins.svg" alt="Витамины" />
              </div>
              <div className="gallery-view__tab-meta">
                <span className="gallery-view__tab-type">Витамины</span>
                <span className="gallery-view__tab-name">Daily Sport Pack</span>
                <span className="gallery-view__tab-cost">1 650 ₽</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
