import { useState } from 'react';
import ItemStats from './ItemStats';
import ProductCard from './ProductCard';

function ProductList({ items }) {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [search, setSearch] = useState('');
  const [favoriteIds, setFavoriteIds] = useState([]);

  const categories = ['Все', ...new Set(items.map((item) => item.category))];

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Все' || item.category === selectedCategory;

    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function handleFavoriteChange(id, isFav) {
    setFavoriteIds((prev) => {
      if (isFav) {
        return prev.includes(id) ? prev : [...prev, id];
      }
      return prev.filter((itemId) => itemId !== id);
    });
  }

  function handleResetFilters() {
    setSelectedCategory('Все');
    setSearch('');
  }

  return (
    <section className="catalog" id="catalog">
      <div className="wrapper">
        <h2 className="section-title">Каталог спортивного питания</h2>

        <ItemStats
          totalCount={items.length}
          filteredCount={filteredItems.length}
          favoritesCount={favoriteIds.length}
        />

        <div className="catalog-controls">
          <div className="catalog-categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`catalog-cat-btn ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="catalog-search">
            <input
              type="text"
              className="catalog-search__input"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Поиск по названию..."
            />
            {search && (
              <button
                type="button"
                className="catalog-search__clear"
                onClick={() => setSearch('')}
                aria-label="Очистить поиск"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="catalog__grid">
            {filteredItems.map((item) => (
              <ProductCard
                key={item.id}
                {...item}
                onFavoriteChange={handleFavoriteChange}
              />
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <p>По вашему запросу ничего не найдено.</p>
            <button
              type="button"
              className="btn btn--accent"
              onClick={handleResetFilters}
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductList;
