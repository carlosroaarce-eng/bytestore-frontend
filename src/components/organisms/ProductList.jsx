import ProductCard from '../molecules/ProductCard';

// Organismo: grilla responsiva de productos.
function ProductList({ products, onView, onAdd, canBuy = true }) {
  if (!products.length) {
    return <div className="alert alert-info">No hay productos para mostrar.</div>;
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
      {products.map((product) => (
        <div className="col" key={product.id}>
          <ProductCard product={product} onView={onView} onAdd={onAdd} canBuy={canBuy} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;