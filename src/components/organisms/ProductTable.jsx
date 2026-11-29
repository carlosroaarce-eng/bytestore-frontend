import { money } from '../../utils/money';
import Badge from '../atoms/Badge';
import Button from '../atoms/Button';

// Organismo: tabla de mantenedor de productos (panel admin).
function ProductTable({ products, onDelete, session }) {
  // Solo el administrador puede eliminar: el vendedor tiene acceso de solo lectura.
  const canEdit = session?.tipo === 'Administrador';

  return (
    <div className="table-responsive">
      <table className="table table-striped align-middle">
        <thead className="table-dark">
          <tr>
            <th>Código</th><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th className="text-end">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.codigo}</td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <img src={product.imagen} alt={product.nombre} width="48" height="48" className="rounded object-fit-cover" />
                  <span>{product.nombre}</span>
                </div>
              </td>
              <td>{product.categoria}</td>
              <td>{money(product.precio)}</td>
              <td><Badge variant={product.stock <= product.stockCritico ? 'danger' : 'success'}>{product.stock}</Badge></td>
              <td className="text-end">
                {canEdit ? (
                  <>
                    <Button variant="outline-primary" className="btn-sm me-2" onClick={() => onDelete(product.id)}>Eliminar</Button>
                  </>
                ) : (
                  <small className="text-secondary">Solo lectura</small>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;