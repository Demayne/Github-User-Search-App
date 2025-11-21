/**
 * SERVER ENTRY POINT - Express API Server
 * ========================================
 * This file sets up the Express server that acts as a proxy for the GitHub API.
 * 
 * Main Functions:
 * - Proxies GitHub API requests to avoid CORS issues and rate limiting on client
 * - Implements security headers using Helmet
 * - Handles rate limiting to prevent abuse
 * - Validates and sanitizes user input
 * - Provides RESTful endpoints for GitHub user, repository, and commit data
 * 
 * API Endpoints:
 * - GET /api/search/users?q=:query - Search for GitHub users
 * - GET /api/users/:username - Get user profile details
 * - GET /api/users/:username/repos - Get user's repositories
 * - GET /api/repos/:owner/:repo - Get repository details
 * - GET /api/repos/:owner/:repo/commits - Get repository commits
 */

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const axios = require('axios');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================
// AXIOS INSTANCE CONFIGURATION
// ============================================

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    'X-GitHub-Api-Version': '2022-11-28',
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'GitHub-Explorer-App',
    ...(process.env.GITHUB_TOKEN && {
      'Authorization': `token ${process.env.GITHUB_TOKEN}`
    })
  },
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for better error handling
githubApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // GitHub API returned an error response
      const { status, data } = error.response;
      error.clientMessage = data.message || `GitHub API Error: ${status}`;
      error.statusCode = status;
    } else if (error.request) {
      // Request was made but no response received
      error.clientMessage = 'Unable to reach GitHub API. Please try again later.';
      error.statusCode = 503;
    } else {
      // Something else happened
      error.clientMessage = 'An unexpected error occurred.';
      error.statusCode = 500;
    }
    return Promise.reject(error);
  }
);

// ============================================
// MIDDLEWARE CONFIGURATION
// ============================================

// Security headers
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));

// CORS configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Request parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: {
    error: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Validate GitHub username/repo name format
 */
const isValidGitHubName = (value) => {
  return value && /^[a-zA-Z0-9]([a-zA-Z0-9-_.]*[a-zA-Z0-9])?$/.test(value);
};

/**
 * Sanitize user input
 */
const sanitizeInput = (input) => {
  return input ? input.trim().replace(/[^\w-_.]/g, '') : '';
};

/**
 * Handle API errors consistently
 */
const handleError = (res, error, defaultMessage = 'An error occurred') => {
  console.error('Error:', error.message);
  
  const statusCode = error.statusCode || error.response?.status || 500;
  const message = error.clientMessage || error.message || defaultMessage;
  
  res.status(statusCode).json({
    error: true,
    message,
    ...(process.env.NODE_ENV === 'development' && {
      details: error.response?.data,
    }),
  });
}; 

// ============================================
// API ROUTES
// ============================================

/**
 * @route   GET /api/health
 * @desc    Health check endpoint
 * @access  Public
 */
app.get('/api/health', (req, res) => {
  const githubToken = process.env.GITHUB_TOKEN ? 'Configured' : 'Not configured';
  
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
    githubToken,
    rateLimit: {
      authenticated: githubToken === 'Configured' ? '5000/hour' : '60/hour',
    },
  });
});

/**
 * @route   GET /api/users/:username
 * @desc    Get a GitHub user's profile
 * @access  Public
 */
app.get('/api/users/:username', async (req, res) => {
  try {
    const rawUsername = (req.params.username || '').trim();

    if (!rawUsername || !isValidGitHubName(rawUsername)) {
      return res.status(400).json({
        error: true,
        message: 'Invalid username format. Username must contain only alphanumeric characters, hyphens, underscores, and periods.',
      });
    }

    const response = await githubApi.get(`/users/${rawUsername}`);
    
    // Return filtered user data
    const userData = {
      login: response.data.login,
      id: response.data.id,
      avatar_url: response.data.avatar_url,
      html_url: response.data.html_url,
      name: response.data.name,
      company: response.data.company,
      blog: response.data.blog,
      location: response.data.location,
      email: response.data.email,
      bio: response.data.bio,
      twitter_username: response.data.twitter_username,
      public_repos: response.data.public_repos,
      public_gists: response.data.public_gists,
      followers: response.data.followers,
      following: response.data.following,
      created_at: response.data.created_at,
      updated_at: response.data.updated_at,
    };

    res.json(userData);
  } catch (error) {
    handleError(res, error, `Error fetching user: ${req.params.username}`);
  }
});

/**
 * @route   GET /api/search/users
 * @desc    Search GitHub users by query
 * @access  Public
 */
app.get('/api/search/users', async (req, res) => {
  try {
    const { q, per_page = 30, page = 1 } = req.query;

    const query = sanitizeInput(q || '');
    if (!query || query.length < 1) {
      return res.status(400).json({
        error: true,
        message: 'Query parameter "q" is required to search users.',
      });
    }

    const perPage = Math.min(Math.max(parseInt(per_page) || 30, 1), 100);
    const pageNum = Math.max(parseInt(page) || 1, 1);

    const response = await githubApi.get(
      `/search/users?q=${encodeURIComponent(query)}&per_page=${perPage}&page=${pageNum}`
    );

    res.json({
      total_count: response.data.total_count,
      incomplete_results: response.data.incomplete_results,
      items: response.data.items?.map((u) => ({
        login: u.login,
        id: u.id,
        avatar_url: u.avatar_url,
        html_url: u.html_url,
        score: u.score,
        type: u.type,
      })) || [],
    });
  } catch (error) {
    handleError(res, error, 'Error searching users');
  }
});

/**
 * @route   GET /api/users/:username/repos
 * @desc    Get a user's repositories
 * @access  Public
 */
app.get('/api/users/:username/repos', async (req, res) => {
  try {
    const rawUsername = (req.params.username || '').trim();
    const { sort = 'updated', per_page = 30, page = 1, type = 'all' } = req.query;

    if (!rawUsername || !isValidGitHubName(rawUsername)) {
      return res.status(400).json({
        error: true,
        message: 'Invalid username format.',
      });
    }

    // Validate and sanitize query parameters
    const perPage = Math.min(Math.max(parseInt(per_page) || 30, 1), 100);
    const pageNum = Math.max(parseInt(page) || 1, 1);
    const validSorts = ['created', 'updated', 'pushed', 'full_name'];
    const sortBy = validSorts.includes(sort) ? sort : 'updated';
    const validTypes = ['all', 'owner', 'member'];
    const repoType = validTypes.includes(type) ? type : 'all';

    const response = await githubApi.get(
      `/users/${rawUsername}/repos?sort=${sortBy}&per_page=${perPage}&page=${pageNum}&type=${repoType}`
    );

    // Return filtered repository data
    const repos = response.data.map(repo => ({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      description: repo.description,
      html_url: repo.html_url,
      homepage: repo.homepage,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      watchers_count: repo.watchers_count,
      forks_count: repo.forks_count,
      open_issues_count: repo.open_issues_count,
      created_at: repo.created_at,
      updated_at: repo.updated_at,
      pushed_at: repo.pushed_at,
      size: repo.size,
      default_branch: repo.default_branch,
      topics: repo.topics,
      private: repo.private,
      fork: repo.fork,
      archived: repo.archived,
    }));

    res.json(repos);
  } catch (error) {
    handleError(res, error, `Error fetching repositories for: ${req.params.username}`);
  }
});

/**
 * @route   GET /api/repos/:owner/:repoName
 * @desc    Get details for a specific repository
 * @access  Public
 */
app.get('/api/repos/:owner/:repoName', async (req, res) => {
  try {
    const rawOwner = (req.params.owner || '').trim();
    const rawRepoName = (req.params.repoName || '').trim();

    if (!isValidGitHubName(rawOwner) || !isValidGitHubName(rawRepoName)) {
      return res.status(400).json({
        error: true,
        message: 'Invalid repository or owner name.',
      });
    }

    const response = await githubApi.get(`/repos/${rawOwner}/${rawRepoName}`);

    // Return filtered repository data
    const repoData = {
      id: response.data.id,
      name: response.data.name,
      full_name: response.data.full_name,
      description: response.data.description,
      html_url: response.data.html_url,
      homepage: response.data.homepage,
      language: response.data.language,
      stargazers_count: response.data.stargazers_count,
      watchers_count: response.data.watchers_count,
      forks_count: response.data.forks_count,
      open_issues_count: response.data.open_issues_count,
      created_at: response.data.created_at,
      updated_at: response.data.updated_at,
      pushed_at: response.data.pushed_at,
      size: response.data.size,
      default_branch: response.data.default_branch,
      topics: response.data.topics,
      license: response.data.license,
      private: response.data.private,
      fork: response.data.fork,
      archived: response.data.archived,
      owner: {
        login: response.data.owner.login,
        avatar_url: response.data.owner.avatar_url,
        html_url: response.data.owner.html_url,
      },
    };

    res.json(repoData);
  } catch (error) {
    handleError(res, error, `Error fetching repository: ${req.params.owner}/${req.params.repoName}`);
  }
});

/**
 * @route   GET /api/repos/:owner/:repoName/commits
 * @desc    Get commits for a specific repository
 * @access  Public
 */
app.get('/api/repos/:owner/:repoName/commits', async (req, res) => {
  try {
    const rawOwner = (req.params.owner || '').trim();
    const rawRepoName = (req.params.repoName || '').trim();
    const { per_page = 10, page = 1, sha, path } = req.query;

    if (!isValidGitHubName(rawOwner) || !isValidGitHubName(rawRepoName)) {
      return res.status(400).json({
        error: true,
        message: 'Invalid repository or owner name.',
      });
    }

    // Validate pagination
    const perPage = Math.min(Math.max(parseInt(per_page) || 10, 1), 100);
    const pageNum = Math.max(parseInt(page) || 1, 1);

    // Build query string
    let queryString = `per_page=${perPage}&page=${pageNum}`;
    if (sha) queryString += `&sha=${sanitizeInput(sha)}`;
    if (path) queryString += `&path=${encodeURIComponent(path)}`;

    const response = await githubApi.get(
      `/repos/${rawOwner}/${rawRepoName}/commits?${queryString}`
    );

    // Return filtered commit data
    const commits = response.data.map(commit => ({
      sha: commit.sha,
      commit: {
        author: {
          name: commit.commit.author.name,
          email: commit.commit.author.email,
          date: commit.commit.author.date,
        },
        committer: {
          name: commit.commit.committer.name,
          date: commit.commit.committer.date,
        },
        message: commit.commit.message,
        comment_count: commit.commit.comment_count,
      },
      author: commit.author ? {
        login: commit.author.login,
        avatar_url: commit.author.avatar_url,
        html_url: commit.author.html_url,
      } : null,
      html_url: commit.html_url,
      parents: commit.parents?.map(p => ({ sha: p.sha, url: p.url })),
    }));

    res.json(commits);
  } catch (error) {
    handleError(res, error, `Error fetching commits for: ${req.params.owner}/${req.params.repoName}`);
  }
});

// ============================================
// ERROR HANDLING
// ============================================

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({
    error: true,
    message: `Cannot ${req.method} ${req.path}`,
    availableEndpoints: [
      'GET /api/health',
      'GET /api/search/users?q=',
      'GET /api/users/:username',
      'GET /api/users/:username/repos',
      'GET /api/repos/:owner/:repo',
      'GET /api/repos/:owner/:repo/commits',
    ],
  });
});

/**
 * Global error handler
 */
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    error: true,
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// ============================================
// SERVER STARTUP
// ============================================

let server;

if (require.main === module) {
  server = app.listen(PORT, () => {
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║         🚀 GitHub Explorer API Server                 ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log(`📡 Server:      http://localhost:${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔗 API Base:    http://localhost:${PORT}/api`);
    console.log(`🔑 GitHub Token: ${process.env.GITHUB_TOKEN ? '✅ Configured' : '⚠️  Not configured (60 req/hour limit)'}`);
    console.log(`🔒 CORS Origin: ${process.env.CLIENT_URL || 'http://localhost:3000'}`);
    console.log('');
    console.log('📚 Available Endpoints:');
    console.log('   GET  /api/health');
    console.log('   GET  /api/search/users?q=');
    console.log('   GET  /api/users/:username');
    console.log('   GET  /api/users/:username/repos');
    console.log('   GET  /api/repos/:owner/:repo');
    console.log('   GET  /api/repos/:owner/:repo/commits');
    console.log('════════════════════════════════════════════════════════');
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
      console.log('HTTP server closed');
      process.exit(0);
    });
  });
}

module.exports = { app, server };
