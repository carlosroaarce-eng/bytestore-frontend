import { useState } from 'react';

import Button from '../atoms/Button';

const FORMULARIO_INICIAL = {
  codigo: '',
  nombre: '',
  descripcion: '',
  categoria: '',
  precio: '',
  stock: '',
  stockCritico: '3',
  imagen: ''
};

// Organismo: formulario de alta de productos para el administrador.
// El backend valida el rol; aquí solo se construye la solicitud.
function ProductForm({ onCreate, categorias = [] }) {
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);
  const [estado, setEstado] = useState({ tipo: '', texto: '' });
  const [guardando, setGuardando] = useState(false);

  function actualizar(campo, valor) {
    setFormulario((prev) => ({ ...prev, [campo]: valor }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    setEstado({ tipo: '', texto: '' });

    const codigo = formulario.codigo.trim();
    const nombre = formulario.nombre.trim();
    const descripcion = formulario.descripcion.trim();
    const categoria = formulario.categoria.trim();
    const precio = Number(formulario.precio);
    const stock = Number(formulario.stock);
    const stockCritico = Number(formulario.stockCritico);

    if (!codigo || !nombre || !descripcion || !categoria) {
      setEstado({ tipo: 'danger', texto: 'Completa código, nombre, descripción y categoría.' });
      return;
    }
    if (formulario.precio === '' || formulario.stock === '' || formulario.stockCritico === '') {
      setEstado({ tipo: 'danger', texto: 'Completa el precio, la cantidad en stock y el stock crítico.' });
      return;
    }
    if (!Number.isInteger(precio) || precio < 0) {
      setEstado({ tipo: 'danger', texto: 'El precio debe ser un número entero mayor o igual a 0.' });
      return;
    }
    if (!Number.isInteger(stock) || stock < 0 || !Number.isInteger(stockCritico) || stockCritico < 0) {
      setEstado({ tipo: 'danger', texto: 'La cantidad y el stock crítico deben ser enteros mayores o iguales a 0.' });
      return;
    }

    setGuardando(true);
    try {
      const resultado = await onCreate({
        codigo,
        nombre,
        descripcion,
        categoria,
        precio,
        stock,
        stockCritico,
        imagen: formulario.imagen.trim() || undefined
      });

      if (resultado?.ok) {
        setFormulario(FORMULARIO_INICIAL);
        setEstado({
          tipo: 'success',
          texto: `Producto "${resultado.producto.nombre}" agregado al catálogo con ${resultado.producto.stock} unidades.`
        });
      } else {
        setEstado({ tipo: 'danger', texto: resultado?.error || 'No se pudo crear el producto.' });
      }
    } catch {
      setEstado({ tipo: 'danger', texto: 'No se pudo crear el producto. Revisa la conexión con la API.' });
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <div className="d-flex flex-column flex-md-row justify-content-between gap-2 mb-3">
          <div>
            <h2 className="h5 mb-1">Agregar producto</h2>
            <p className="text-secondary small mb-0">
              Crea un producto nuevo con su descripción, precio y stock disponible.
            </p>
          </div>
          <span className="badge text-bg-primary align-self-start">Solo administrador</span>
        </div>

        <form onSubmit={enviar} noValidate>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label" htmlFor="producto-codigo">Código</label>
              <input
                id="producto-codigo"
                className="form-control"
                value={formulario.codigo}
                onChange={(e) => actualizar('codigo', e.target.value)}
                placeholder="Ej: KB007"
                disabled={guardando}
              />
            </div>
            <div className="col-md-5">
              <label className="form-label" htmlFor="producto-nombre">Nombre</label>
              <input
                id="producto-nombre"
                className="form-control"
                value={formulario.nombre}
                onChange={(e) => actualizar('nombre', e.target.value)}
                placeholder="Ej: Teclado inalámbrico"
                disabled={guardando}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label" htmlFor="producto-categoria">Categoría</label>
              <input
                id="producto-categoria"
                className="form-control"
                list="categorias-producto"
                value={formulario.categoria}
                onChange={(e) => actualizar('categoria', e.target.value)}
                placeholder="Ej: Periféricos"
                disabled={guardando}
              />
              <datalist id="categorias-producto">
                {categorias.map((categoria) => <option key={categoria} value={categoria} />)}
              </datalist>
            </div>

            <div className="col-12">
              <label className="form-label" htmlFor="producto-descripcion">Descripción</label>
              <textarea
                id="producto-descripcion"
                className="form-control"
                rows="2"
                value={formulario.descripcion}
                onChange={(e) => actualizar('descripcion', e.target.value)}
                placeholder="Describe las características principales del producto."
                disabled={guardando}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label" htmlFor="producto-precio">Precio (CLP)</label>
              <input
                id="producto-precio"
                className="form-control"
                type="number"
                min="0"
                step="1"
                value={formulario.precio}
                onChange={(e) => actualizar('precio', e.target.value)}
                placeholder="45000"
                disabled={guardando}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label" htmlFor="producto-stock">Cantidad en stock</label>
              <input
                id="producto-stock"
                className="form-control"
                type="number"
                min="0"
                step="1"
                value={formulario.stock}
                onChange={(e) => actualizar('stock', e.target.value)}
                placeholder="15"
                disabled={guardando}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label" htmlFor="producto-stock-critico">Stock crítico</label>
              <input
                id="producto-stock-critico"
                className="form-control"
                type="number"
                min="0"
                step="1"
                value={formulario.stockCritico}
                onChange={(e) => actualizar('stockCritico', e.target.value)}
                disabled={guardando}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label" htmlFor="producto-imagen">Imagen (URL opcional)</label>
              <input
                id="producto-imagen"
                className="form-control"
                value={formulario.imagen}
                onChange={(e) => actualizar('imagen', e.target.value)}
                placeholder="https://..."
                disabled={guardando}
              />
            </div>

            <div className="col-12 d-flex flex-wrap align-items-center gap-3">
              <Button type="submit" variant="success" disabled={guardando}>
                {guardando ? 'Guardando...' : 'Agregar producto'}
              </Button>
              {estado.texto ? (
                <span className={`small text-${estado.tipo}`} role="status">{estado.texto}</span>
              ) : (
                <span className="small text-secondary">El producto aparecerá en el catálogo y en los gráficos.</span>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;
