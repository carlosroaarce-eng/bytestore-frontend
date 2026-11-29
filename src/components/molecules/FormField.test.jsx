import { fireEvent, render, screen } from '@testing-library/react';
import FormField from './FormField';

test('renderiza label e input', () => {
  render(<FormField label="Nombre" name="nombre" value="" onChange={() => {}} />);
  expect(screen.getByText('Nombre')).toBeInTheDocument();
});

test('muestra error cuando se entrega', () => {
  render(<FormField label="Nombre" name="nombre" value="" onChange={() => {}} error="Obligatorio" />);
  expect(screen.getByText('Obligatorio')).toBeInTheDocument();
});