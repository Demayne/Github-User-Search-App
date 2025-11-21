/**
 * API SERVICE - HTTP Client for Backend Communication
 * ====================================================
 * This file creates and configures an axios instance for making API requests to the backend.
 * 
 * Main Functions:
 * - Creates axios instance with base URL configuration
 * - Implements request/response interceptors for error handling
 * - Provides methods to interact with GitHub API through backend proxy
 * 
 * Exported Functions:
 * - searchUsers(query) - Search for GitHub users by username
 * - searchUser(username) - Get a specific user's profile (alias: getUserDetails)
 * - getUserRepos(username, perPage) - Get user's public repositories
 * - getRepoDetails(owner, repo) - Get detailed repository information
 * - getRepoCommits(owner, repo, perPage) - Get recent commits for a repository
 */

import axios from 'axios';

// Determine base URL based on environment
const baseURL = process.env.REACT_APP_API_BASE || 
  (window.location.hostname === 'localhost' 
    ? 'http://localhost:5000/api' 
    : '/api');

// Create axios instance with default config
const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const serverMessage = error.response?.data?.message;
    
    let message;
    
    if (serverMessage) {
      message = serverMessage;
    } else if (status === 404) {
      message = 'Resource not found';
    } else if (status === 429) {
      message = 'Too many requests. Please slow down and try again.';
    } else if (status === 403) {
      message = 'Access forbidden. API rate limit may have been exceeded.';
    } else if (status >= 500) {
      message = 'Server error. Please try again later.';
    } else if (error.code === 'ECONNABORTED') {
      message = 'Request timeout. Please check your connection.';
    } else if (error.message === 'Network Error') {
      message = 'Network error. Please check your internet connection.';
    } else {
      message = 'Something went wrong. Please try again.';
    }
    
    return Promise.reject(new Error(message));
  }
);

// Request interceptor (optional - for adding auth tokens, etc.)
api.interceptors.request.use(
  (config) => {
    // Add any request modifications here (e.g., auth tokens)
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Search for a GitHub user by username
 * @param {string} username - GitHub username
 * @returns {Promise<Object>} User data
 */
export const searchUser = async (username) => {
  const response = await api.get(`/users/${encodeURIComponent(username)}`);
  return response.data;
};

/**
 * Get a GitHub user's profile (alias for clarity in pages/tests)
 * @param {string} username - GitHub username
 * @returns {Promise<Object>} User data
 */
export const getUserDetails = async (username) => {
  const response = await api.get(`/users/${encodeURIComponent(username)}`);
  return response.data;
};

/**
 * Get repositories for a GitHub user
 * @param {string} username - GitHub username
 * @param {Object} params - Query parameters (per_page, sort, etc.)
 * @returns {Promise<Array>} Array of repositories
 */
export const getUserRepos = async (username, params = {}) => {
  const response = await api.get(`/users/${encodeURIComponent(username)}/repos`, {
    params: {
      per_page: 50,
      sort: 'updated',
      ...params,
    },
  });
  return response.data;
};

/**
 * Get details for a specific repository
 * @param {string} owner - Repository owner username
 * @param {string} repo - Repository name
 * @returns {Promise<Object>} Repository details
 */
export const getRepoDetails = async (owner, repo) => {
  const response = await api.get(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`
  );
  return response.data;
};

/**
 * Get commits for a specific repository
 * @param {string} owner - Repository owner username
 * @param {string} repo - Repository name
 * @param {number} perPage - Number of commits to fetch (default: 5)
 * @returns {Promise<Array>} Array of commits
 */
export const getRepoCommits = async (owner, repo, perPage = 5) => {
  const response = await api.get(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/commits`,
    {
      params: {
        per_page: perPage,
      },
    }
  );
  return response.data;
};

/**
 * Health check for API
 * @returns {Promise<Object>} Health status
 */
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;