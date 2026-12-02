import { useState } from 'react';

const SHOWCASE_ITEMS = [
  {
    img: '/img/protein.svg',
    badge: '⭐ Бестселлер',
    cat: 'Сывороточный протеин',
    title: 'Сывороточный протеин 100% Gold Whey',
    desc: 'Высокоочищенная белковая матрица с быстрой кинетикой усвоения. Способствует эффективному росту сухой мышечной массы, снижает катаболизм и ускоряет регенерацию мышечных волокон.',
    specs: [
      ['25 г', 'Белок на порцию'],
      ['5.5 г', 'BCAA аминокислоты'],
      ['1.2 г', 'Углеводы'],
      ['32', 'Порции в банке']
    ],
    price: '3 190 ₽',
    oldPrice: '3 800 ₽',
    shortType: 'Протеин',
    shortName: '100% Gold Whey'
  },
  {
    img: '/img/bcaa.svg',
    badge: '⚡ Выносливость',
    cat: 'Аминокислоты BCAA',
    title: 'Аминокислотный комплекс BCAA 8:1:1 Recovery',
    desc: 'Мощная формула с усиленной дозировкой L-лейцина для мгновенной защиты мышц от разрушения при интенсивном тренинге и снижения мышечной крепатуры.',
    specs: [
      ['7 500 мг', 'BCAA в порции'],
      ['8:1:1', 'Пропорция L-лейцина'],
      ['0 кал', 'Калорийность'],
      ['40', 'Порций в банке']
    ],
    price: '1 890 ₽',
    oldPrice: '2 350 ₽',
    shortType: 'BCAA 8:1:1',
    shortName: 'BCAA Recovery'
  },
  {
    img: '/img/creatine.svg',
    badge: '💪 Взрывная сила',
    cat: 'Креатин моногидрат',
    title: 'Креатин Моногидрат UltraPure 300g',
    desc: 'Фармацевтический микронизированный креатин для увеличения силовых показателей, взрывной мощи и выносливости.',
    specs: [
      ['5 000 мг', 'Чистый креатин'],
      ['200 mesh', 'Ультрапомол'],
      ['100%', 'Биодоступность'],
      ['60', 'Порций в банке']
    ],
    price: '1 390 ₽',
    oldPrice: '1 750 ₽',
    shortType: 'Креатин',
    shortName: 'UltraPure 300g'
  },
  {
    img: '/img/vitamins.svg',
    badge: '🛡️ Здоровье & Иммунитет',
    cat: 'Витаминно-минеральный комплекс',
    title: 'Мультивитамины Daily Sport Men & Women',
    desc: 'Полноценный комплекс из 30 микронутриентов, минералов и антиоксидантов для поддержки иммунной системы, суставов и связок.',
    specs: [
      ['30', 'Микронутриентов'],
      ['Хелат', 'Легкое усвоение'],
      ['100%', 'Дневная норма'],
      ['60', 'Капсул в банке']
    ],
    price: '1 650 ₽',
    oldPrice: '2 050 ₽',
    shortType: 'Витамины',
    shortName: 'Daily Sport Pack'
  }
];

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SHOWCASE_ITEMS[activeIndex];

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
              <span className="gallery-view__badge">{current.badge}</span>
              <div className="gallery-view__image-box">
                <img src={current.img} alt={current.title} className="gallery-view__current-img" />
              </div>
            </div>

            <div className="gallery-view__details">
              <span className="gallery-view__category">{current.cat}</span>
              <h3 className="gallery-view__name">{current.title}</h3>
              <p className="gallery-view__desc">{current.desc}</p>

              <div className="gallery-view__specs">
                {current.specs.map(([val, lbl]) => (
                  <div key={lbl} className="gallery-view__spec-item">
                    <span className="gallery-view__spec-value">{val}</span>
                    <span className="gallery-view__spec-label">{lbl}</span>
                  </div>
                ))}
              </div>

              <div className="gallery-view__actions">
                <div className="gallery-view__price-wrap">
                  <span className="gallery-view__price">{current.price}</span>
                  <span className="gallery-view__old-price">{current.oldPrice}</span>
                </div>
                <a href="#catalog" className="btn btn--accent gallery-view__order-btn">
                  Перейти в каталог &rarr;
                </a>
              </div>
            </div>
          </div>

          <div className="gallery-view__tabs">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                className={`gallery-view__tab ${idx === activeIndex ? 'is-selected' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <div className="gallery-view__tab-icon">
                  <img src={item.img} alt={item.shortName} />
                </div>
                <div className="gallery-view__tab-meta">
                  <span className="gallery-view__tab-type">{item.shortType}</span>
                  <span className="gallery-view__tab-name">{item.shortName}</span>
                  <span className="gallery-view__tab-cost">{item.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
