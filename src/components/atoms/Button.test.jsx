import { fireEvent, render, screen } from '@testing-library/react';
import Button from './Button';

test('renderiza el texto del botón', () => {
  render(<Button>Hola</Button>);
  expect(screen.getByText('Hola')).toBeInTheDocument();
});

test('llama a onClick al hacer clic', () => {
  const onClick = jest.fn();
  render(<Button onClick={onClick}>Click</Button>);
  fireEvent.click(screen.getByText('Click'));
  expect(onClick).toHaveBeenCalled();
});