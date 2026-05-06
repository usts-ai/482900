import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test("rend le titre principal", () => {
  render(<App />);
  expect(screen.getByText(/Chiffrage BTP/i)).toBeInTheDocument();
});
