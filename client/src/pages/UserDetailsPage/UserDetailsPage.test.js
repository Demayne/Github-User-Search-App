// client/src/pages/UserDetailsPage/UserDetailsPage.test.js
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import UserDetailsPage from './UserDetailsPage';
import * as api from '../../services/api';

// Mock the entire api service module
// This allows us to control the return values of functions like getUserDetails and getUserRepos
jest.mock('../../services/api');

describe('UserDetailsPage', () => {
  // Mock data that simulates a successful API response
  const mockUser = {
    login: 'testuser',
    name: 'Test User',
    avatar_url: 'https://via.placeholder.com/150',
    bio: 'A test user bio.',
    followers: 10,
    following: 5,
    html_url: 'https://github.com/testuser',
  };

  const mockRepos = [
    { id: 1, name: 'repo1', description: 'First test repo' },
    { id: 2, name: 'repo2', description: 'Second test repo' },
  ];

  // A helper function to render the component within a router context,
  // as it uses hooks like useParams and Link.
  const renderComponent = () => {
    return render(
      <MemoryRouter initialEntries={['/user/testuser']}>
        <Routes>
          <Route path="/user/:username" element={<UserDetailsPage />} />
        </Routes>
      </MemoryRouter>
    );
  };

  // Test case for the successful data fetching scenario
  test('renders user details and repositories on successful fetch', async () => {
    // Configure the mock API functions to return successful data
    api.getUserDetails.mockResolvedValue(mockUser);
    api.getUserRepos.mockResolvedValue(mockRepos);

    renderComponent();

    // Use `waitFor` to handle the asynchronous nature of data fetching.
    // We expect the user's name and repository names to appear in the document.
    await waitFor(() => {
      expect(screen.getByText('Test User (testuser)')).toBeInTheDocument();
      expect(screen.getByText('A test user bio.')).toBeInTheDocument();
      expect(screen.getByText('repo1')).toBeInTheDocument();
      expect(screen.getByText('repo2')).toBeInTheDocument();
    });
  });

  // Test case for the API error scenario
  test('renders an error message when the API call fails', async () => {
    // Configure the mock API function to reject with an error
    const errorMessage = 'Failed to fetch user details';
    api.getUserDetails.mockRejectedValue(new Error(errorMessage));
    api.getUserRepos.mockResolvedValue([]); // Assume repos might still be called

    renderComponent();

    // We expect an error message to be displayed.
    await waitFor(() => {
      expect(screen.getByText('Oops! Something went wrong.')).toBeInTheDocument();
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  // Test case for the loading state
  test('renders a loader while fetching data', () => {
    // For this test, we don't resolve the mock promises,
    // so the component remains in its loading state.
    api.getUserDetails.mockReturnValue(new Promise(() => {}));
    api.getUserRepos.mockReturnValue(new Promise(() => {}));

    renderComponent();

    // We expect the loader to be present. This assumes your Loader component has a specific structure.
    expect(document.querySelector('.loader')).toBeInTheDocument();
  });
});