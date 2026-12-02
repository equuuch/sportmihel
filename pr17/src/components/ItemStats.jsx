function ItemStats({ totalCount, filteredCount, favoritesCount }) {
  return (
    <div className="catalog-stats">
      <div className="catalog-stats__item">
        <span className="catalog-stats__value">{totalCount}</span>
        <span className="catalog-stats__label">Всего товаров</span>
      </div>
      <div className="catalog-stats__item">
        <span className="catalog-stats__value">{filteredCount}</span>
        <span className="catalog-stats__label">Отображается сейчас</span>
      </div>
      <div className="catalog-stats__item">
        <span className="catalog-stats__value">{favoritesCount}</span>
        <span className="catalog-stats__label">В избранном</span>
      </div>
    </div>
  );
}

export default ItemStats;
