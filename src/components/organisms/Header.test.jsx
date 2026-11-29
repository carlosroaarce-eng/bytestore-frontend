import { fireEvent, render, screen } from '@testing-library/react';
import Header from './Header';

const noop = () => {};

test('renderiza marca ByteStore y contador', () => {
  render(<Header cartCount={3} session={null} currentPage="home" onNavigate={noop} onLogout={noop} />);
  expect(screen.getByText('ByteStore')).toBeInTheDocument();
  expect(screen.getByText('3')).toBeInTheDocument();
});

test('muestra enlaces iniciar sesión y registrarse si no hay sesión', () => {
  render(<Header cartCount={0} session={null} currentPage="home" onNavigate={noop} onLogout={noop} />);
  expect(screen.getByText('Iniciar sesión')).toBeInTheDocument();
  expect(screen.getByText('Registrarse')).toBeInTheDocument();
});

test('llama onNavigate al hacer clic en Productos', () => {
  const onNavigate = jest.fn();
  render(<Header cartCount={0} session={null} currentPage="home" onNavigate={onNavigate} onLogout={noop} />);
  fireEvent.click(screen.getByText('Productos'));
  expect(onNavigate).toHaveBeenCalledWith('products');
});

test('renderiza sesión admin y enlace Admin', () => {
  render(<Header cartCount={1} session={{ nombres: 'Admin', tipo: 'Administrador' }} currentPage="admin" onNavigate={noop} onLogout={noop} />);
  expect(screen.getByText('Admin')).toBeInTheDocument();
  expect(screen.getByText(/Admin · Administrador/)).toBeInTheDocument();
});

test('llama onLogout', () => {
  const onLogout = jest.fn();
  render(<Header cartCount={0} session={{ nombres: 'Admin', tipo: 'Administrador' }} currentPage="home" onNavigate={noop} onLogout={onLogout} />);
  fireEvent.click(screen.getByText('Salir'));
  expect(onLogout).toHaveBeenCalled();
});

test('navega por todos los enlaces', () => {
  const onNavigate = jest.fn();
  render(<Header cartCount={0} session={null} currentPage="home" onNavigate={onNavigate} onLogout={noop} />);
  ['Inicio','Productos','Nosotros','Blog','Contacto'].forEach((label) => {
    fireEvent.click(screen.getByText(label));
  });
  expect(onNavigate).toHaveBeenCalledTimes(5);
});

test('navega con botón carrito', () => {
  const onNavigate = jest.fn();
  render(<Header cartCount={0} session={null} currentPage="home" onNavigate={onNavigate} onLogout={noop} />);
  fireEvent.click(screen.getByText(/Carrito/));
  expect(onNavigate).toHaveBeenCalledWith('cart');
});

test('navega a login y register', () => {
  const onNavigate = jest.fn();
  render(<Header cartCount={0} session={null} currentPage="home" onNavigate={onNavigate} onLogout={noop} />);
  fireEvent.click(screen.getByText('Iniciar sesión'));
  fireEvent.click(screen.getByText('Registrarse'));
  expect(onNavigate).toHaveBeenCalledWith('login');
  expect(onNavigate).toHaveBeenCalledWith('register');
});