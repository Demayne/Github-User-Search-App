// client/src/components/SearchBox.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import renderer from 'react-test-renderer';
import SearchBox from './SearchBox';

it('renders correctly', () => {
  const tree = renderer.create(<SearchBox onSearch={() => {}} />).toJSON();
  expect(tree).toMatchSnapshot();
});

it('calls onSearch with the correct username on submit', () => {
  const mockOnSearch = jest.fn();
  render(<SearchBox onSearch={mockOnSearch} />);

  const inputElement = screen.getByPlaceholderText(/search for a github user/i);
  fireEvent.change(inputElement, { target: { value: 'testuser' } });

  const buttonElement = screen.getByRole('button', { name: /search/i });
  fireEvent.click(buttonElement);

  expect(mockOnSearch).toHaveBeenCalledTimes(1);
  expect(mockOnSearch).toHaveBeenCalledWith('testuser');
});

it('updates the input value on change', () => {
  const mockOnSearch = jest.fn();
  render(<SearchBox onSearch={mockOnSearch} />);

  const inputElement = screen.getByPlaceholderText(/search for a github user/i);
  fireEvent.change(inputElement, { target: { value: 'anotheruser' } });

  expect(inputElement.value).toBe('anotheruser');
});
