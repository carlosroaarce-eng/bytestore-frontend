import { render, screen } from '@testing-library/react';
import Badge from './Badge';

test('renderiza contenido del badge', () => {
  render(<Badge variant="primary">Periféricos</Badge>);
  expect(screen.getByText('Periféricos')).toBeInTheDocument();
});