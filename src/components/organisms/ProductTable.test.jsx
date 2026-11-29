import { fireEvent, render, screen } from '@testing-library/react';
import ProductTable from './ProductTable';

const products = [{ id: 1, codigo: 'KB001', nombre: 'Teclado', categoria: 'Periféricos', precio: 1000, stock: 2, stockCritico: 1, imagen: 'x.jpg' }];

test('renderiza código y nombre', () => {
  render(<ProductTable products={products} onDelete={() => {}} session={{ tipo: 'Administrador' }} />);
  expect(screen.getByText('KB001')).toBeInTheDocument();
  expect(screen.getByText('Teclado')).toBeInTheDocument();
});

test('llama onDelete al eliminar (admin)', () => {
  const onDelete = jest.fn();
  render(<ProductTable products={products} onDelete={onDelete} session={{ tipo: 'Administrador' }} />);
  fireEvent.click(screen.getByText('Eliminar'));
  expect(onDelete).toHaveBeenCalledWith(1);
});

test('muestra solo lectura sin permisos', () => {
  render(<ProductTable products={products} onDelete={() => {}} session={{ tipo: 'Cliente' }} />);
  expect(screen.getByText(/Solo lectura/)).toBeInTheDocument();
});