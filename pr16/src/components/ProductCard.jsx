import { useState } from 'react';
import FavoriteButton from './FavoriteButton';

function formatPrice(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return value;
  return `${num.toLocaleString('ru-RU')} ₽`;
}

function ProductCard({
  id,
  title,
  description,
  category,
  image,
  isActive,
  year,
  price,
  brand,
  serving,
  onFavoriteChange
}) {
  const [isOpen, setIsOpen] = useState(false);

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

      <button
        type="button"
        className="catalog-card__details-btn"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? 'Скрыть ▲' : 'Подробнее ▼'}
      </button>

      {isOpen && (
        <div className="catalog-card__details">
          <p><strong>Бренд:</strong> {brand}</p>
          <p><strong>Состав / порции:</strong> {serving}</p>
          <p><strong>Год партии:</strong> {year}</p>
        </div>
      )}

      <div className="catalog-card__meta">
        <span className="catalog-card__price">{formatPrice(price)}</span>
        <FavoriteButton onToggle={(nextState) => onFavoriteChange(id, nextState)} />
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
