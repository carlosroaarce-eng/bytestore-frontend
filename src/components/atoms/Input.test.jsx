import { fireEvent, render, screen } from '@testing-library/react';
import Input from './Input';

test('renderiza input controlado', () => {
  const onChange = jest.fn();
  render(<Input value="hola" onChange={onChange} placeholder="Escribe" />);
  expect(screen.getByPlaceholderText('Escribe')).toHaveValue('hola');
});

test('llama onChange al escribir', () => {
  const onChange = jest.fn();
  render(<Input value="" onChange={onChange} placeholder="X" />);
  fireEvent.change(screen.getByPlaceholderText('X'), { target: { value: 'a' } });
  expect(onChange).toHaveBeenCalled();
});