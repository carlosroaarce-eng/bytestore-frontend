import { fireEvent, render, screen } from '@testing-library/react';
import ProductCard from './ProductCard';

const producto = {
  id: 1,
  codigo: 'KB001',
  nombre: 'Teclado Mecánico RGB',
  descripcion: 'Teclado gamer',
  precio: 45000,
  stock: 15,
  stockCritico: 3,
  categoria: 'Periféricos',
  imagen: 'https://example.com/teclado.jpg'
};

test('renderiza el nombre y la categoría del producto', () => {
  render(<ProductCard product={producto} onView={() => {}} onAdd={() => {}} />);
  expect(screen.getByText('Teclado Mecánico RGB')).toBeInTheDocument();
  expect(screen.getByText('Periféricos')).toBeInTheDocument();
});

test('deshabilita el botón añadir cuando no hay stock', () => {
  render(<ProductCard product={{ ...producto, stock: 0 }} onView={() => {}} onAdd={() => {}} />);
  expect(screen.getByText('Añadir')).toBeDisabled();
});

test('ejecuta onAdd con el id del producto', () => {
  const onAdd = jest.fn();
  render(<ProductCard product={producto} onView={() => {}} onAdd={onAdd} />);
  fireEvent.click(screen.getByText('Añadir'));
  expect(onAdd).toHaveBeenCalledWith(1);
});

test('ejecuta onView con el id del producto', () => {
  const onView = jest.fn();
  render(<ProductCard product={producto} onView={onView} onAdd={() => {}} />);
  fireEvent.click(screen.getByText('Ver detalle'));
  expect(onView).toHaveBeenCalledWith(1);
});

test('maneja error de imagen', () => {
  render(<ProductCard product={producto} onView={() => {}} onAdd={() => {}} />);
  const img = screen.getByAltText(producto.nombre);
  fireEvent.error(img);
  expect(img.getAttribute('src')).toContain('pexels');
});