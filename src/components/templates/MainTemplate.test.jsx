import { fireEvent, render, screen } from '@testing-library/react';
import MainTemplate from './MainTemplate';

test('renderiza children y footer', () => {
  render(<MainTemplate cartCount={0} session={null} currentPage="home" onNavigate={() => {}} onLogout={() => {}}>Hijo</MainTemplate>);
  expect(screen.getByText('Hijo')).toBeInTheDocument();
  expect(screen.getByText(/2026 ByteStore/)).toBeInTheDocument();
});

test('footer links llaman onNavigate', () => {
  const onNavigate = jest.fn();
  render(<MainTemplate cartCount={0} session={null} currentPage="home" onNavigate={onNavigate} onLogout={() => {}}>Hijo</MainTemplate>);
  fireEvent.click(screen.getByText('Periféricos'));
  fireEvent.click(screen.getByText('Monitores'));
  fireEvent.click(screen.getByText('Accesorios'));
  expect(onNavigate).toHaveBeenCalledWith('products');
});