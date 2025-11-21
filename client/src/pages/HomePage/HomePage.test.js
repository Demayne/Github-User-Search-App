// client/src/pages/HomePage/HomePage.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import HomePage from './HomePage';

// Snapshot Test: Ensures the UI does not change unexpectedly.
test('renders HomePage and matches snapshot', () => {
  const { asFragment } = render(
    <BrowserRouter>
      <HomePage />
    </BrowserRouter>
  );
  expect(asFragment()).toMatchSnapshot();
});

// Unit Test: Checks for the presence of the search box.
test('renders search box on the home page', () => {
  render(
    <BrowserRouter>
      <HomePage />
    </BrowserRouter>
  );
  const searchInput = screen.getByPlaceholderText(/search for a github user/i);
  expect(searchInput).toBeInTheDocument();
});
