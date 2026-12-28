import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('redirects a signed-out customer from order history to login', () => {
  window.history.replaceState({}, '', '/history');
  render(<App />);
  expect(window.location.pathname).toBe('/login');
  expect(screen.getByRole('button', { name: 'Log In' })).toBeInTheDocument();
});

test('offers registration with an optional restaurant manager role', () => {
  window.history.replaceState({}, '', '/login');
  render(<App />);
  fireEvent.click(screen.getByText('Sign up'));
  expect(screen.getByRole('button', { name: 'Create Account' })).toBeInTheDocument();
  expect(screen.getByRole('checkbox')).not.toBeChecked();
  expect(screen.getByText(/Register as Restaurant Manager/)).toBeInTheDocument();
});
