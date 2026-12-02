function ProductCard({ title, description, category, image, isActive, year, price }) {
  return (
    <article className={`catalog-item catalog-card ${!isActive ? 'catalog-card--inactive' : ''}`}>
      <div className="catalog-card__top">
        <span className="catalog-card__category">{category}</span>
        <span className={`catalog-card__status ${isActive ? 'is-active' : 'is-inactive'}`}>
          {isActive ? 'В наличии' : 'Неактуально'}
        </span>
      </div>

      <div className="catalog-card__image-wrap">
        <img src={image} alt={title} className="catalog-card__image" />
      </div>

      <div className="catalog-item__body">
        <h3 className="catalog-item__title">{title}</h3>
        <p className="catalog-item__desc">{description}</p>
      </div>

      <div className="catalog-card__meta">
        <span className="catalog-card__year">Партия: {year}</span>
        <span className="catalog-card__price">{price}</span>
      </div>

      <a
        href="#order"
        className={`catalog-item__link ${!isActive ? 'catalog-item__link--disabled' : ''}`}
      >
        {isActive ? 'Заказать →' : 'Нет в наличии'}
      </a>
    </article>
  );
}

export default ProductCard;
