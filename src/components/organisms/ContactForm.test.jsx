import { fireEvent, render, screen } from '@testing-library/react';
import ContactForm from './ContactForm';

test('muestra errores si se envía vacío', () => {
  render(<ContactForm />);
  fireEvent.click(screen.getByText('Enviar mensaje'));
  expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
  expect(screen.getByText('El correo es obligatorio.')).toBeInTheDocument();
  expect(screen.getByText('El comentario es obligatorio.')).toBeInTheDocument();
});

test('valida correo inválido', () => {
  render(<ContactForm />);
  fireEvent.change(screen.getByPlaceholderText('Tu nombre'), { target: { name: 'nombre', value: 'Juan' } });
  fireEvent.change(screen.getByPlaceholderText('tu@correo.com'), { target: { name: 'correo', value: 'juan@hotmail.com' } });
  fireEvent.change(screen.getByPlaceholderText('Escribe tu mensaje'), { target: { name: 'comentario', value: 'Hola' } });
  fireEvent.click(screen.getByText('Enviar mensaje'));
  expect(screen.getByText(/Usa @duoc.cl/i)).toBeInTheDocument();
});

test('envía correctamente con datos válidos', () => {
  render(<ContactForm />);
  fireEvent.change(screen.getByPlaceholderText('Tu nombre'), { target: { name: 'nombre', value: 'Juan' } });
  fireEvent.change(screen.getByPlaceholderText('tu@correo.com'), { target: { name: 'correo', value: 'juan@gmail.com' } });
  fireEvent.change(screen.getByPlaceholderText('Escribe tu mensaje'), { target: { name: 'comentario', value: 'Hola' } });
  fireEvent.click(screen.getByText('Enviar mensaje'));
  expect(screen.getByText('Mensaje enviado correctamente.')).toBeInTheDocument();
});

test('valida límite de comentario', () => {
  render(<ContactForm />);
  const text = 'a'.repeat(501);
  fireEvent.change(screen.getByPlaceholderText('Tu nombre'), { target: { name: 'nombre', value: 'Juan' } });
  fireEvent.change(screen.getByPlaceholderText('tu@correo.com'), { target: { name: 'correo', value: 'juan@gmail.com' } });
  fireEvent.change(screen.getByPlaceholderText('Escribe tu mensaje'), { target: { name: 'comentario', value: text } });
  fireEvent.click(screen.getByText('Enviar mensaje'));
  expect(screen.getByText('Máximo 500 caracteres.')).toBeInTheDocument();
});