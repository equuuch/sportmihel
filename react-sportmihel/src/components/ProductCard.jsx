function ProductCard() {
  return (
    <article className="catalog-item">
      <div className="catalog-item__body">
        <svg className="catalog-item__icon" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm6 12H6v-1.4c0-2 4-3.1 6-3.1s6 1.1 6 3.1V18z"
          />
        </svg>
        <h3 className="catalog-item__title">Сывороточный протеин 100% Gold Whey</h3>
        <p className="catalog-item__desc">
          Высокоочищенная белковая матрица с быстрой кинетикой усвоения для роста сухой мышечной массы и восстановления.
        </p>
      </div>
      <a href="#order" className="catalog-item__link">Заказать &rarr;</a>
    </article>
  );
}

export default ProductCard;
