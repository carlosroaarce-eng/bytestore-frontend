import { fireEvent, render, screen } from '@testing-library/react';
import CartList from './CartList';

const cart = [{ id: 1, nombre: 'Teclado', precio: 1000, cantidad: 2, imagen: 'x.jpg' }];

test('muestra carrito vacío', () => {
  render(<CartList cart={[]} onIncrement={() => {}} onDecrement={() => {}} onRemove={() => {}} onClear={() => {}} onCheckout={() => {}} />);
  expect(screen.getByText(/Tu carrito está vacío/)).toBeInTheDocument();
});

test('renderiza items y total', () => {
  render(<CartList cart={cart} onIncrement={() => {}} onDecrement={() => {}} onRemove={() => {}} onClear={() => {}} onCheckout={() => {}} />);
  expect(screen.getByText('Teclado')).toBeInTheDocument();
  expect(screen.getByText(/Total:/)).toBeInTheDocument();
});

test('llama onRemove', () => {
  const onRemove = jest.fn();
  render(<CartList cart={cart} onIncrement={() => {}} onDecrement={() => {}} onRemove={onRemove} onClear={() => {}} onCheckout={() => {}} />);
  fireEvent.click(screen.getByText('Eliminar'));
  expect(onRemove).toHaveBeenCalledWith(1);
});

test('llama onIncrement/onDecrement/onClear/onCheckout', () => {
  const onIncrement = jest.fn();
  const onDecrement = jest.fn();
  const onClear = jest.fn();
  const onCheckout = jest.fn();
  render(<CartList cart={cart} onIncrement={onIncrement} onDecrement={onDecrement} onRemove={() => {}} onClear={onClear} onCheckout={onCheckout} />);
  fireEvent.click(screen.getAllByText('+')[0]);
  fireEvent.click(screen.getAllByText('−')[0]);
  fireEvent.click(screen.getByText('Vaciar'));
  fireEvent.click(screen.getByText('Finalizar compra'));
  expect(onIncrement).toHaveBeenCalledWith(1);
  expect(onDecrement).toHaveBeenCalledWith(1);
  expect(onClear).toHaveBeenCalled();
  expect(onCheckout).toHaveBeenCalled();
});