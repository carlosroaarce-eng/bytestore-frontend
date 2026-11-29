import { money } from '../../utils/money';
import Badge from '../atoms/Badge';
import Button from '../atoms/Button';

// Molécula: tarjeta de producto reutilizable.
// Recibe un producto (props) y funciones para ver detalle y añadir al carrito.
function ProductCard({ product, onView, onAdd }) {
  const sinStock = product.stock <= 0;
  return (
    <div className="card h-100 shadow-sm product-card">
      <img
        src={product.imagen}
        className="card-img-top"
        alt={product.nombre}
        loading="lazy"
        onError={(e) => { e.currentTarget.src = 'https://images.pexels.com/photos/574073/pexels-photo-574073.jpeg?auto=compress&cs=tinysrgb&w=900'; }}
      />
      <div className="card-body d-flex flex-column">
        <Badge>{product.categoria}</Badge>
        <h3 className="h5 mt-2">{product.nombre}</h3>
        <p className="text-secondary small flex-grow-1">{product.descripcion}</p>
        <div className="d-flex justify-content-between align-items-center gap-2">
          <strong className="fs-5">{money(product.precio)}</strong>
          <span className={`small ${product.stock <= product.stockCritico ? 'text-danger' : 'text-success'}`}>
            Stock: {product.stock}
          </span>
        </div>
      </div>
      <div className="card-footer bg-white border-0 d-flex gap-2 p-3">
        <Button variant="outline-dark" className="flex-fill" onClick={() => onView(product.id)}>
          Ver detalle
        </Button>
        <Button variant="primary" className="flex-fill" onClick={() => onAdd(product.id)} disabled={sinStock}>
          Añadir
        </Button>
      </div>
    </div>
  );
}

export default ProductCard;