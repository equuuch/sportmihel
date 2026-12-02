import { useEffect } from 'react';
import ItemStats from './ItemStats';
import ProductCard from './ProductCard';

function ProductList({ items }) {
  const activeItems = items.filter((item) => item.isActive);
  const sortedItems = [...items].sort((a, b) => b.year - a.year);
  const totalCount = items.length;
  const activeCount = activeItems.length;

  useEffect(() => {
    console.log('Всего элементов:', totalCount);
    console.log('Актуальных элементов:', activeCount);
    console.log('Только актуальные (filter):', activeItems);
    console.log('Отсортированный список по году (sort):', sortedItems);
  }, [items]);

  return (
    <section className="catalog" id="catalog">
      <div className="wrapper">
        <h2 className="section-title">Каталог спортивного питания</h2>

        <ItemStats items={items} />

        <div className="catalog__grid">
          {sortedItems.map((item) => (
            <ProductCard
              key={item.id}
              {...item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductList;
