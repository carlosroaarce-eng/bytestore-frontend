import { fireEvent, render, screen } from '@testing-library/react';
import LoginForm from './LoginForm';

test('muestra errores si se envía vacío', () => {
  render(<LoginForm onSuccess={() => {}} />);
  fireEvent.click(screen.getByText('Ingresar'));
  expect(screen.getByText('El correo es obligatorio.')).toBeInTheDocument();
  expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument();
});

test('valida correo y password', () => {
  render(<LoginForm onSuccess={() => {}} />);
  fireEvent.change(screen.getByLabelText(/Correo/i), { target: { value: 'x@hotmail.com' } });
  fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: '12' } });
  fireEvent.click(screen.getByText('Ingresar'));
  expect(screen.getByText(/Usa @duoc.cl/i)).toBeInTheDocument();
  expect(screen.getByText(/Debe tener entre 4 y 10/i)).toBeInTheDocument();
});

test('muestra error con credenciales inválidas', () => {
  render(<LoginForm onSuccess={() => {}} />);
  fireEvent.change(screen.getByLabelText(/Correo/i), { target: { value: 'x@gmail.com' } });
  fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: '1234' } });
  fireEvent.click(screen.getByText('Ingresar'));
  expect(screen.getByText(/no válidas/i)).toBeInTheDocument();
});

test('llama onSuccess con credenciales demo válidas', () => {
  const onSuccess = jest.fn();
  render(<LoginForm onSuccess={onSuccess} />);
  fireEvent.change(screen.getByLabelText(/Correo/i), { target: { value: 'admin@gmail.com' } });
  fireEvent.change(screen.getByLabelText(/Contraseña/i), { target: { value: '1234' } });
  fireEvent.click(screen.getByText('Ingresar'));
  expect(onSuccess).toHaveBeenCalled();
});