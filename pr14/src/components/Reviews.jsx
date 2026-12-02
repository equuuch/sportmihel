function StarIcon() {
  return (
    <svg viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function Reviews() {
  return (
    <section className="reviews-section" id="reviews">
      <div className="wrapper">
        <h2 className="section-title">Отзывы спортсменов</h2>

        <div className="reviews-section__grid">
          <article className="review-box">
            <div className="review-box__top">
              <div className="review-box__person">
                <div className="review-box__avatar">МС</div>
                <div className="review-box__meta">
                  <span className="review-box__author">Михаил Соколов</span>
                  <span className="review-box__status">КМС по пауэрлифтингу</span>
                </div>
              </div>
              <div className="review-box__stars" aria-label="5 звезд">
                <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
              </div>
            </div>
            <p className="review-box__text">
              «Беру сывороточный протеин и креатин уже третий месяц. Вкус шоколада отличный, порошок растворяется без комков даже в холодном молоке. Доставка в Санкт-Петербург за 2 дня. Результатом силовых очень доволен!»
            </p>
          </article>

          <article className="review-box">
            <div className="review-box__top">
              <div className="review-box__person">
                <div className="review-box__avatar">ЕП</div>
                <div className="review-box__meta">
                  <span className="review-box__author">Екатерина Попова</span>
                  <span className="review-box__status">Фитнес-тренер</span>
                </div>
              </div>
              <div className="review-box__stars" aria-label="5 звезд">
                <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
              </div>
            </div>
            <p className="review-box__text">
              «Регулярно заказываю BCAA и мультивитамины себе и подопечным. Состав полностью соответствует европейским стандартам, восстанавливаться после интенсивных нагрузок стало гораздо легче. Консультанты всегда на связи!»
            </p>
          </article>

          <article className="review-box review-box--full">
            <div className="review-box__top">
              <div className="review-box__person">
                <div className="review-box__avatar">АВ</div>
                <div className="review-box__meta">
                  <span className="review-box__author">Артем Васильев</span>
                  <span className="review-box__status">Марафонец</span>
                </div>
              </div>
              <div className="review-box__stars" aria-label="5 звезд">
                <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
              </div>
            </div>
            <p className="review-box__text">
              «Отличный выбор изотоников и витаминных комплексов для циклических видов спорта. Проверил серийные номера на официальном сайте бренда — 100% подлинность. Доставили в пункт выдачи точно в срок перед важным стартом!»
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Reviews;
