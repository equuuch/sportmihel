import { useEffect, useState } from 'react';
import ItemStats from './ItemStats';
import ProductCard from './ProductCard';

function ProductList({ items, onAddToCart, cart = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [search, setSearch] = useState('');
  const [onlyActive, setOnlyActive] = useState(false);
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('year_desc');
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [apiProducts, setApiProducts] = useState(null);

  const categories = ['Все', ...new Set(items.map((item) => item.category))];

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      search,
      category: selectedCategory,
      onlyActive: String(onlyActive),
      maxPrice,
      sort: sortBy
    });

    fetch(`/api/products?${params.toString()}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data)) setApiProducts(data);
      })
      .catch(() => {
        setApiProducts(null);
      });

    return () => controller.abort();
  }, [search, selectedCategory, onlyActive, maxPrice, sortBy]);

  const localFiltered = items
    .filter((item) => {
      const matchesCategory =
        selectedCategory === 'Все' || item.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      const matchesActive = !onlyActive || item.isActive;
      const parsedMax = Number(maxPrice);
      const matchesPrice = !maxPrice || Number.isNaN(parsedMax) || Number(item.price) <= parsedMax;

      return matchesCategory && matchesSearch && matchesActive && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'year_asc') return a.year - b.year;
      if (sortBy === 'price_asc') return Number(a.price) - Number(b.price);
      if (sortBy === 'price_desc') return Number(b.price) - Number(a.price);
      return b.year - a.year;
    });

  const displayedItems = apiProducts || localFiltered;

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
    setOnlyActive(false);
    setMaxPrice('');
    setSortBy('year_desc');
  }

  return (
    <section className="catalog" id="catalog">
      <div className="wrapper">
        <h2 className="section-title">Каталог спортивного питания</h2>

        <ItemStats
          totalCount={items.length}
          filteredCount={displayedItems.length}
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
              placeholder="Поиск по названию или описанию..."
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

        <div className="catalog-filters-bar">
          <label className="catalog-checkbox-label">
            <input
              type="checkbox"
              checked={onlyActive}
              onChange={(e) => setOnlyActive(e.target.checked)}
            />
            <span>Только в наличии</span>
          </label>

          <select
            className="lead-form__control catalog-filter-select"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            aria-label="Фильтр по цене"
          >
            <option value="">Любая цена</option>
            <option value="1500">До 1 500 ₽</option>
            <option value="2000">До 2 000 ₽</option>
            <option value="3500">До 3 500 ₽</option>
          </select>

          <select
            className="lead-form__control catalog-filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Сортировка"
          >
            <option value="year_desc">Сначала новые партии (год ↓)</option>
            <option value="year_asc">Сначала старые партии (год ↑)</option>
            <option value="price_asc">Сначала дешевле (цена ↑)</option>
            <option value="price_desc">Сначала дороже (цена ↓)</option>
          </select>

          <button type="button" className="btn btn--outline" onClick={handleResetFilters}>
            Сбросить все фильтры
          </button>
        </div>

        {displayedItems.length > 0 ? (
          <div className="catalog__grid">
            {displayedItems.map((item) => {
              const inCart = cart.find((c) => c.id === item.id);
              return (
                <ProductCard
                  key={item.id}
                  {...item}
                  onFavoriteChange={handleFavoriteChange}
                  onAddToCart={onAddToCart}
                  cartQuantity={inCart ? inCart.quantity : 0}
                />
              );
            })}
          </div>
        ) : (
          <div className="catalog-empty">
            <p>По выбранным условиям товары не найдены.</p>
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
