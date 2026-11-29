import { render, screen } from '@testing-library/react';
import Label from './Label';

test('renderiza texto de la etiqueta', () => {
  render(<Label>Campo</Label>);
  expect(screen.getByText('Campo')).toBeInTheDocument();
});