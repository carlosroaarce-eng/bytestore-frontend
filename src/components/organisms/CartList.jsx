import { money } from '../../utils/money';
import Button from '../atoms/Button';

// Organismo: lista del carrito con controles de cantidad y eliminación.
function CartList({ cart, onIncrement, onDecrement, onRemove, onClear, onCheckout }) {
  if (cart.length === 0) {
    return <div className="alert alert-secondary">Tu carrito está vacío.</div>;
  }

  const total = cart.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

  return (
    <div>
      {cart.map((item) => (
        <div className="card shadow-sm mb-3" key={item.id}>
          <div className="card-body">
            <div className="row g-3 align-items-center">
              <div className="col-4 col-md-2">
                <img src={item.imagen} alt={item.nombre} className="img-fluid rounded cart-img" />
              </div>
              <div className="col-8 col-md-4">
                <h2 className="h6 mb-1">{item.nombre}</h2>
                <div className="small text-secondary">{money(item.precio)} c/u</div>
              </div>
              <div className="col-7 col-md-3">
                <div className="input-group">
                  <Button variant="outline-secondary" className="btn-sm" onClick={() => onDecrement(item.id)}>−</Button>
                  <span className="input-group-text flex-grow-1 justify-content-center">{item.cantidad}</span>
                  <Button variant="outline-secondary" className="btn-sm" onClick={() => onIncrement(item.id)}>+</Button>
                </div>
              </div>
              <div className="col-5 col-md-2 text-end fw-bold">{money(item.precio * item.cantidad)}</div>
              <div className="col-12 col-md-1 text-end">
                <Button variant="outline-danger" className="btn-sm" onClick={() => onRemove(item.id)}>Eliminar</Button>
              </div>
            </div>
          </div>
        </div>
      ))}
      <div className="card shadow-sm">
        <div className="card-body d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div className="fs-5 fw-bold">Total: {money(total)}</div>
          <div className="d-flex gap-2">
            <Button variant="outline-dark" onClick={onClear}>Vaciar</Button>
            <Button variant="success" onClick={onCheckout}>Finalizar compra</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartList;