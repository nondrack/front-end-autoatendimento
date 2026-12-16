import React from 'react';
import { render, screen } from '@testing-library/react';
import { Home } from './pages/Home';

jest.mock('react-router-dom', () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

test('renders the self-checkout welcome screen', () => {
  render(<Home />);
  expect(screen.getByRole('heading', { name: /suas compras, no seu ritmo/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /começar compra/i })).toHaveAttribute('href', '/InformarCPF');
});
