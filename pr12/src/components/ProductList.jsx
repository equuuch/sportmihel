import ProductCard from './ProductCard';

function ProductList() {
  return (
    <section className="catalog" id="catalog">
      <div className="wrapper">
        <h2 className="section-title">Популярные категории</h2>

        <div className="catalog__grid">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>
    </section>
  );
}

export default ProductList;
