import { fireEvent, render, screen } from '@testing-library/react';
import ProductList from './ProductList';

const products = [
  { id: 1, nombre: 'Teclado', descripcion: 'd', precio: 1000, stock: 2, stockCritico: 1, categoria: 'Periféricos', imagen: 'x.jpg' }
];

test('renderiza productos', () => {
  render(<ProductList products={products} onView={() => {}} onAdd={() => {}} />);
  expect(screen.getByText('Teclado')).toBeInTheDocument();
});

test('muestra mensaje si no hay productos', () => {
  render(<ProductList products={[]} onView={() => {}} onAdd={() => {}} />);
  expect(screen.getByText(/No hay productos/)).toBeInTheDocument();
});

test('ejecuta onAdd', () => {
  const onAdd = jest.fn();
  render(<ProductList products={products} onView={() => {}} onAdd={onAdd} />);
  fireEvent.click(screen.getByText('Añadir'));
  expect(onAdd).toHaveBeenCalled();
});