// client/src/pages/RepoDetailsPage/RepoDetailsPage.test.js
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import RepoDetailsPage from './RepoDetailsPage';
import * as api from '../../services/api';

// Mock the entire api service module
jest.mock('../../services/api');

describe('RepoDetailsPage', () => {
  // Mock data for a successful API response
  const mockRepo = {
    name: 'test-repo',
    description: 'A great test repository.',
    stargazers_count: 123,
    forks_count: 45,
    open_issues_count: 6,
    created_at: '2023-01-01T12:00:00Z',
    pushed_at: '2023-10-10T12:00:00Z',
    html_url: 'https://github.com/testuser/test-repo',
  };

  const mockCommits = [
    { sha: 'sha1', commit: { message: 'Initial commit', author: { name: 'Test Author', date: '2023-01-01T12:00:00Z' } } },
    { sha: 'sha2', commit: { message: 'Fix bug', author: { name: 'Test Author', date: '2023-02-01T12:00:00Z' } } },
  ];

  // Helper function to render the component within a router context
  const renderComponent = () => {
    return render(
      <MemoryRouter initialEntries={['/repo/testuser/test-repo']}>
        <Routes>
          <Route path="/repo/:username/:repoName" element={<RepoDetailsPage />} />
        </Routes>
      </MemoryRouter>
    );
  };

  // Test case for the successful data fetching scenario
  test('renders repo details and commits on successful fetch', async () => {
    // Configure mocks to return successful data
    api.getRepoDetails.mockResolvedValue(mockRepo);
    api.getRepoCommits.mockResolvedValue(mockCommits);

    renderComponent();

    // Wait for the asynchronous operations to complete and check for the data
    await waitFor(() => {
      expect(screen.getByText('test-repo')).toBeInTheDocument();
      expect(screen.getByText('A great test repository.')).toBeInTheDocument();
      expect(screen.getByText('Initial commit')).toBeInTheDocument();
      expect(screen.getByText('Fix bug')).toBeInTheDocument();
    });
  });

  // Test case for the API error scenario
  test('renders an error message when the API call fails', async () => {
    // Configure the mock to reject with an error
    const errorMessage = 'Failed to fetch repo details';
    api.getRepoDetails.mockRejectedValue(new Error(errorMessage));
    api.getRepoCommits.mockResolvedValue([]);

    renderComponent();

    // Expect the error message to be displayed
    await waitFor(() => {
      expect(screen.getByText('Oops! Something went wrong.')).toBeInTheDocument();
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  // Test case for the loading state
  test('renders a loader while fetching data', () => {
    // Keep the promises pending to test the loading state
    api.getRepoDetails.mockReturnValue(new Promise(() => {}));
    api.getRepoCommits.mockReturnValue(new Promise(() => {}));

    renderComponent();

    // Expect the loader to be present
    expect(document.querySelector('.loader')).toBeInTheDocument();
  });
});