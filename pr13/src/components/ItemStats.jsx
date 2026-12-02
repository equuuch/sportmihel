function ItemStats({ items }) {
  const totalCount = items.length;
  const activeCount = items.filter((item) => item.isActive).length;
  const categories = new Set(items.map((item) => item.category));

  return (
    <div className="catalog-stats">
      <div className="catalog-stats__item">
        <span className="catalog-stats__value">{totalCount}</span>
        <span className="catalog-stats__label">Всего товаров</span>
      </div>
      <div className="catalog-stats__item">
        <span className="catalog-stats__value">{activeCount}</span>
        <span className="catalog-stats__label">В наличии</span>
      </div>
      <div className="catalog-stats__item">
        <span className="catalog-stats__value">{categories.size}</span>
        <span className="catalog-stats__label">Категорий</span>
      </div>
    </div>
  );
}

export default ItemStats;
