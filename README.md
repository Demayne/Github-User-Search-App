# 🚀 GitHub Explorer - Full-Stack Web Application

![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![Express](https://img.shields.io/badge/Express-4.18.2-green?logo=express)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![GitHub API](https://img.shields.io/badge/GitHub_API-v3-black?logo=github)
![Jest](https://img.shields.io/badge/Jest-29.7.0-red?logo=jest)
![SASS](https://img.shields.io/badge/SASS-1.80.5-pink?logo=sass)

A modern, full-stack web application for exploring GitHub users, repositories, and commit histories. Built with React on the frontend and Express on the backend, this application provides a seamless, secure, and user-friendly interface to browse GitHub's vast ecosystem.

---

## 📋 Table of Contents

1. [Overview](#-overview)
2. [Features](#-features)
3. [Technology Stack](#-technology-stack)
4. [Prerequisites](#-prerequisites)
5. [Installation & Setup](#-installation--setup)
6. [Environment Configuration](#-environment-configuration)
7. [Running the Application](#-running-the-application)
8. [API Endpoints](#-api-endpoints)
9. [Testing](#-testing)
10. [Project Structure](#-project-structure)
11. [Usage Guide](#-usage-guide)
12. [Troubleshooting](#-troubleshooting)
13. [Security Features](#-security-features)
14. [Future Enhancements](#-future-enhancements)
15. [Contributing](#-contributing)
16. [License](#-license)

---

## 🎯 Overview

GitHub Explorer is a capstone project demonstrating proficiency in full-stack web development using modern JavaScript frameworks. The application interfaces with the GitHub REST API to provide users with an intuitive way to search for GitHub users, view detailed profiles, browse repositories, and explore commit histories.

**Key Highlights:**
- **Backend Proxy Architecture**: All GitHub API calls are handled server-side to avoid CORS issues and protect API credentials
- **Responsive UI**: Mobile-first design that works seamlessly across devices
- **Comprehensive Testing**: 27 total tests (16 backend + 11 frontend) ensuring code quality
- **Security-First**: Implements Helmet, CORS, rate limiting, and input validation
- **Professional Code Quality**: Well-organized, documented, and following industry best practices

---

## ✨ Features

### 🔍 User Features

- **🔎 Real-Time User Search**: Search for GitHub users with instant results and validation
- **👤 Detailed User Profiles**: View comprehensive user information including:
  - Profile picture with gradient effects
  - Bio and account creation date
  - Follower/following counts
  - Public repository count
  - Location, company, and website links
- **📚 Repository Browsing**: 
  - Grid layout with sorting options (updated, stars, name, forks)
  - Repository statistics (stars, forks, issues, language)
  - Visual badges for private, forked, and archived repos
  - Click to view detailed repository information
- **📝 Commit History**: View the last 5 commits with:
  - Commit messages and SHA hashes
  - Author information and avatars
  - Relative timestamps
  - Links to view full commit on GitHub
- **🕐 Recent Searches**: Quick access to your 5 most recent searches (session-based)
- **🌓 Theme Toggle**: Switch between light and dark modes with persistent preferences

### 🛠️ Technical Features

- **🔐 Secure API Proxy**: Backend handles all GitHub API requests
- **⚡ Rate Limiting**: Protection against API abuse (configurable)
- **📱 Responsive Design**: Mobile-first approach with smooth animations
- **🧪 Comprehensive Testing**: Snapshot tests and unit tests on both sides
- **♿ Accessibility**: ARIA labels and semantic HTML
- **🎨 Modern Styling**: SCSS with CSS variables for theming
- **🚦 Loading States**: Visual feedback during data fetching
- **❌ Error Handling**: User-friendly error messages with dismiss functionality
- **🔗 Breadcrumb Navigation**: Easy navigation through user → repo → commits flow

---

## 🛠️ Technology Stack

### Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI library for building component-based interfaces |
| **React Router** | 6.28.0 | Client-side routing and navigation |
| **Axios** | 0.27.2 | HTTP client for API requests |
| **SASS** | 1.80.5 | CSS preprocessor for advanced styling |
| **React Icons** | 5.3.0 | Icon library (Font Awesome) |
| **PropTypes** | 15.8.1 | Runtime type checking for React props |

### Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 18+ | JavaScript runtime environment |
| **Express** | 4.18.2 | Web application framework |
| **Helmet** | 8.1.0 | Security middleware for HTTP headers |
| **CORS** | 2.8.5 | Cross-Origin Resource Sharing middleware |
| **Express Rate Limit** | 7.1.5 | Rate limiting middleware |
| **Morgan** | 1.10.0 | HTTP request logger |
| **Axios** | 1.13.2 | HTTP client for GitHub API requests |
| **dotenv** | 16.4.5 | Environment variable management |

### Testing & Development Tools

| Technology | Version | Purpose |
|------------|---------|---------|
| **Jest** | 29.7.0 | JavaScript testing framework |
| **Supertest** | 7.1.1 | HTTP assertion library for API tests |
| **React Testing Library** | 14.1.2 | React component testing utilities |
| **React Test Renderer** | 18.3.1 | Snapshot testing for React |
| **Nodemon** | 3.1.10 | Auto-restart development server |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.0.0 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)
- **Command Prompt** (Windows) or **Terminal** (macOS/Linux)
- **GitHub Account** (optional - for obtaining a personal access token to increase API rate limits)

**System Requirements:**
- Operating System: Windows 10+, macOS 10.15+, or Linux
- RAM: 4GB minimum, 8GB recommended
- Disk Space: 500MB for node_modules

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd react-express-capstone
```

### Step 2: Install Server Dependencies

**Windows (Command Prompt):**
```cmd
cd server
npm install
```

**macOS/Linux (Terminal):**
```bash
cd server
npm install
```

This will install all backend dependencies including Express, Helmet, CORS, etc.

### Step 3: Install Client Dependencies

**Windows:**
```cmd
cd ..\client
npm install
```

**macOS/Linux:**
```bash
cd ../client
npm install
```

This will install all frontend dependencies including React, React Router, Axios, etc.

### Step 4: Configure Environment Variables

Create a `.env` file in the `server` folder:

**Windows:**
```cmd
cd ..\server
copy .env.example .env
notepad .env
```

**macOS/Linux:**
```bash
cd ../server
cp .env.example .env
nano .env
```

---

## ⚙️ Environment Configuration

### Server Environment Variables (`server/.env`)

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CLIENT_URL=http://localhost:3000

# GitHub API Configuration (Optional but Recommended)
# Without a token: ~60 requests/hour
# With a token: 5,000 requests/hour
# Get your token at: https://github.com/settings/tokens
GITHUB_TOKEN=

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000        # 15 minutes in milliseconds
RATE_LIMIT_MAX_REQUESTS=100        # Max requests per window
```

**Environment Variable Details:**

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `PORT` | No | 5000 | Port for Express server |
| `NODE_ENV` | No | development | Environment mode |
| `CLIENT_URL` | No | http://localhost:3000 | Frontend URL for CORS |
| `GITHUB_TOKEN` | No | (none) | GitHub personal access token |
| `RATE_LIMIT_WINDOW_MS` | No | 900000 | Rate limit time window |
| `RATE_LIMIT_MAX_REQUESTS` | No | 100 | Max requests per window |

### Client Environment Variables (`client/.env` - Optional)

```env
# API Base URL Override (only needed if not using proxy)
REACT_APP_API_BASE=http://localhost:5000/api
```

**Note**: The client uses `package.json` proxy configuration by default, so this file is typically not needed in development.

### Getting a GitHub Personal Access Token

1. Go to [GitHub Settings → Tokens](https://github.com/settings/tokens)
2. Click **"Generate new token (classic)"**
3. Give it a descriptive name (e.g., "GitHub Explorer App")
4. Select scopes: **public_repo** (read access to public repositories)
5. Click **"Generate token"**
6. Copy the token and paste it into your `server/.env` file as `GITHUB_TOKEN=your_token_here`

⚠️ **Important**: Never commit your `.env` file to version control!

---

## 🏃 Running the Application

### Development Mode (Recommended)

You'll need **two terminal windows/tabs** running simultaneously:

#### Terminal 1: Start the Backend Server

**Windows:**
```cmd
cd /d server
npm run dev
```

**macOS/Linux:**
```bash
cd server
npm run dev
```

Expected output:
```
[nodemon] starting `node index.js`
✅ Server running on port 5000
```

#### Terminal 2: Start the Frontend Client

**Windows:**
```cmd
cd /d client
npm start
```

**macOS/Linux:**
```bash
cd client
npm start
```

Expected output:
```
Compiled successfully!

You can now view github-explorer-client in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

The application will automatically open in your default browser at `http://localhost:3000`.

### Production Mode

#### Build the Frontend

**Windows:**
```cmd
cd /d client
npm run build
```

**macOS/Linux:**
```bash
cd client
npm run build
```

This creates an optimized production build in the `client/build` folder.

#### Run Production Server

**Windows:**
```cmd
cd /d server
set NODE_ENV=production
npm start
```

**macOS/Linux:**
```bash
cd server
NODE_ENV=production npm start
```

---

## 📡 API Endpoints

The Express backend provides the following RESTful API endpoints:

### Health Check

#### `GET /api/health`

Check if the server is running.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-11-14T12:34:56.789Z",
  "uptime": 123.456
}
```

### User Search

#### `GET /api/search/users?q=<query>`

Search for GitHub users by username.

**Query Parameters:**
- `q` (string, required): Search query (username)

**Example Request:**
```
GET /api/search/users?q=octocat
```

**Example Response:**
```json
{
  "items": [
    {
      "login": "octocat",
      "avatar_url": "https://avatars.githubusercontent.com/u/...",
      "html_url": "https://github.com/octocat",
      ...
    }
  ]
}
```

### User Profile

#### `GET /api/users/:username`

Get detailed information about a specific user.

**Path Parameters:**
- `username` (string, required): GitHub username

**Example Request:**
```
GET /api/users/octocat
```

**Example Response:**
```json
{
  "login": "octocat",
  "name": "The Octocat",
  "avatar_url": "https://...",
  "bio": "GitHub mascot",
  "location": "San Francisco",
  "company": "@github",
  "blog": "https://github.blog",
  "public_repos": 8,
  "followers": 5000,
  "following": 9,
  "created_at": "2011-01-25T18:44:36Z"
}
```

### User Repositories

#### `GET /api/users/:username/repos`

Get all public repositories for a user.

**Path Parameters:**
- `username` (string, required): GitHub username

**Query Parameters:**
- `per_page` (number, optional): Results per page (default: 30, max: 100)
- `sort` (string, optional): Sort by `created`, `updated`, `pushed`, `full_name` (default: `updated`)

**Example Request:**
```
GET /api/users/octocat/repos?per_page=10&sort=updated
```

### Repository Details

#### `GET /api/repos/:owner/:repo`

Get detailed information about a specific repository.

**Path Parameters:**
- `owner` (string, required): Repository owner username
- `repo` (string, required): Repository name

**Example Request:**
```
GET /api/repos/octocat/Hello-World
```

### Repository Commits

#### `GET /api/repos/:owner/:repo/commits`

Get recent commits for a repository.

**Path Parameters:**
- `owner` (string, required): Repository owner username
- `repo` (string, required): Repository name

**Query Parameters:**
- `per_page` (number, optional): Number of commits to return (default: 5, max: 100)

**Example Request:**
```
GET /api/repos/octocat/Hello-World/commits?per_page=5
```

### Error Responses

All endpoints return consistent error responses:

**400 Bad Request** (Invalid input):
```json
{
  "error": true,
  "message": "Invalid username format"
}
```

**404 Not Found** (Resource doesn't exist):
```json
{
  "error": true,
  "message": "User not found"
}
```

**429 Too Many Requests** (Rate limit exceeded):
```json
{
  "error": true,
  "message": "Too many requests. Please try again later."
}
```

---

## 🧪 Testing

The application includes comprehensive test suites for both frontend and backend.

### Running All Tests

#### Backend Tests (16 tests)

**Windows:**
```cmd
cd /d server
npm test
```

**macOS/Linux:**
```bash
cd server
npm test
```

**Expected Output:**
```
PASS  __tests__/api.test.js
  ✓ Health check endpoint (50ms)
  ✓ Search users endpoint (120ms)
  ✓ Get user details (100ms)
  ...
  
Test Suites: 1 passed, 1 total
Tests:       16 passed, 16 total
```

#### Frontend Tests (11 tests)

**Windows:**
```cmd
cd /d client
npm test
```

**macOS/Linux:**
```bash
cd client
npm test
```

**Expected Output:**
```
PASS  src/pages/HomePage/HomePage.test.js
PASS  src/components/SearchBox/SearchBox.test.js
PASS  src/pages/UserDetailsPage/UserDetailsPage.test.js
PASS  src/pages/RepoDetailsPage/RepoDetailsPage.test.js

Test Suites: 4 passed, 4 total
Tests:       11 passed, 11 total
Snapshots:   2 passed, 2 total
```

### Test Coverage

**Windows:**
```cmd
cd /d client
npm run test:coverage
```

**macOS/Linux:**
```bash
cd client
npm run test:coverage
```

This generates a coverage report showing which parts of your code are tested.

---

## 📁 Project Structure

```
react-express-capstone/
│
├── 📁 client/                          # React frontend application
│   ├── 📁 public/                      # Static assets
│   │   └── index.html                  # HTML template
│   │
│   ├── 📁 src/                         # Source code
│   │   ├── 📁 components/              # Reusable UI components
│   │   │   ├── CommitList/             # Commit list component
│   │   │   ├── ErrorBoundary/          # Error boundary wrapper
│   │   │   ├── ErrorMessage/           # Error display component
│   │   │   ├── Footer/                 # App footer
│   │   │   ├── Header/                 # App header with navigation
│   │   │   ├── Loader/                 # Loading spinner
│   │   │   ├── RepoDetails/            # Repository details card
│   │   │   ├── RepoList/               # Repository grid
│   │   │   ├── SearchBox/              # Search input component
│   │   │   ├── ThemeSwitcher/          # Light/dark mode toggle
│   │   │   └── UserDetails/            # User profile card
│   │   │
│   │   ├── 📁 pages/                   # Route pages
│   │   │   ├── HomePage/               # Landing page with search
│   │   │   ├── NotFound/               # 404 error page
│   │   │   ├── RepoDetailsPage/        # Repository details page
│   │   │   └── UserDetailsPage/        # User profile page
│   │   │
│   │   ├── 📁 services/                # API integration
│   │   │   └── api.js                  # Axios instance & API methods
│   │   │
│   │   ├── 📁 context/                 # React Context providers
│   │   │   └── ThemeContext.js         # Theme management context
│   │   │
│   │   ├── 📁 styles/                  # SCSS stylesheets
│   │   │   ├── 📁 components/          # Component-specific styles
│   │   │   ├── 📁 pages/               # Page-specific styles
│   │   │   ├── _variables.scss         # SCSS/CSS variables
│   │   │   ├── base.scss               # Global base styles
│   │   │   └── App.scss                # Main app styles
│   │   │
│   │   ├── App.js                      # Root component with routing
│   │   ├── index.js                    # React entry point
│   │   └── setupTests.js               # Jest configuration
│   │
│   ├── package.json                    # Frontend dependencies
│   ├── .env                            # Environment variables (optional)
│   └── README.md                       # Frontend documentation
│
├── 📁 server/                          # Express backend application
│   ├── 📁 __tests__/                   # Server test suites
│   │   └── api.test.js                 # API endpoint tests
│   │
│   ├── index.js                        # Main server file
│   ├── package.json                    # Backend dependencies
│   ├── .env                            # Environment variables
│   └── .env.example                    # Environment template
│
├── client/resources.txt                # Frontend learning resources
├── server/resources.txt                # Backend learning resources
├── README.md                           # This file (project documentation)
└── instructions.txt                    # Original project requirements
```

---

## 📖 Usage Guide

### 1. Searching for GitHub Users

1. Navigate to the home page (`http://localhost:3000`)
2. Enter a GitHub username in the search box
3. Press Enter or click the Search button
4. The application will validate the input and search for matching users
5. If found, you'll be automatically redirected to the user's profile page

**Tips:**
- Recent searches are saved for quick access (up to 5 searches)
- Click any recent search chip to re-search that user
- Invalid usernames will show an error message

### 2. Viewing User Profiles

Once on a user's profile page, you'll see:

**Profile Card:**
- User's avatar with gradient effect
- Name and username
- Bio (if available)
- Location, company, and website links
- Statistics: Followers, Following, Public Repos
- Account creation date

**Repository Grid:**
- All public repositories
- Sorting options: Updated, Stars, Name, Forks
- Repository cards showing:
  - Name and description
  - Statistics (stars, forks, issues)
  - Programming language
  - Last updated timestamp
  - Badges for private/forked/archived repos

### 3. Exploring Repositories

Click on any repository card to view detailed information:

**Repository Details:**
- Full name and description
- Repository statistics (stars, forks, watchers, issues)
- Programming language and license
- Topics/tags
- Creation and last update dates
- Links to GitHub repository and homepage

**Breadcrumb Navigation:**
- Home → Username → Repository
- Click any breadcrumb to navigate back

**Recent Commits Section:**
- Last 5 commits to the repository
- Each commit shows:
  - Commit message
  - Author name and avatar
  - Timestamp (relative or absolute)
  - SHA hash (truncated)
  - Link to view full commit on GitHub

### 4. Using the Theme Switcher

The application supports both light and dark themes:

1. Click the sun/moon icon in the header
2. The theme will switch instantly
3. Your preference is saved in localStorage
4. The theme persists across browser sessions

**Default Theme:** Dark mode

---

## 🔧 Troubleshooting

### Common Issues

**Issue 1: "Cannot connect to server"**

**Solutions:**
1. Ensure the backend server is running: `cd server && npm run dev`
2. Check if port 5000 is already in use: `netstat -ano | findstr :5000` (Windows)
3. Verify proxy setting in `client/package.json` points to `http://localhost:5000`

**Issue 2: "GitHub API rate limit exceeded"**

**Solutions:**
1. Add a GitHub Personal Access Token to `server/.env`
2. Get token at: https://github.com/settings/tokens
3. Rate limit increases from 60/hour to 5,000/hour with a token

**Issue 3: "Tests failing"**

**Solutions:**
1. Clear node_modules: `rmdir /s /q node_modules && npm install` (Windows)
2. Clear Jest cache: `npm test -- --clearCache`
3. Ensure Node version 18+: `node --version`

**Issue 4: "Port already in use"**

**Solutions:**
1. Find process: `netstat -ano | findstr :5000` (Windows)
2. Kill process: `taskkill /PID <process_id> /F` (Windows)
3. Or change port in `server/.env`: `PORT=5001`

**Issue 5: "CORS errors"**

**Solutions:**
1. Verify CORS is configured in `server/index.js`
2. Check `CLIENT_URL` in `server/.env` matches frontend URL
3. Use proxy in `client/package.json` (recommended)

---

## 🔐 Security Features

- **Helmet.js**: Secure HTTP headers (CSP, XSS protection, etc.)
- **CORS**: Configured cross-origin policies
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Sanitized user inputs
- **Error Handling**: No sensitive data exposure
- **Timeouts**: Request timeout protection
- **Environment Variables**: Sensitive data protected

---

## 🚧 Future Enhancements

- [ ] User authentication (GitHub OAuth)
- [ ] Favorite repositories
- [ ] Repository comparison
- [ ] Advanced search filters
- [ ] Pagination for large result sets
- [ ] Infinite scroll
- [ ] Repository file browser
- [ ] Star/unstar repositories
- [ ] User analytics dashboard
- [ ] Export data functionality

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm test`
5. Commit: `git commit -m "Add amazing feature"`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

---

## 📄 License

This project is developed as part of the HyperionDev Full-Stack Web Development Bootcamp.

**Educational Use**: This project is intended for educational purposes and portfolio demonstration.

---

## 👨‍💻 Author

**[Your Name]**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

## 🙏 Acknowledgments

- **HyperionDev Bootcamp** - Comprehensive curriculum and project requirements
- **GitHub API** - Free, accessible API documentation
- **React Community** - Excellent documentation and resources
- **Express.js Team** - Robust web framework
- **Open Source Contributors** - Amazing libraries used in this project

---

## 📞 Support

For issues or questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review [GitHub API Documentation](https://docs.github.com/en/rest)
3. Check existing issues on GitHub
4. Open a new issue with detailed information

### Resources

- 📚 [Frontend Resources](client/resources.txt)
- 📚 [Backend Resources](server/resources.txt)
- 📋 [Project Requirements](instructions.txt)

---

<div align="center">

**⭐ If you found this project helpful, please give it a star! ⭐**

**Made with ❤️ using React & Express**

[🔝 Back to Top](#-github-explorer---full-stack-web-application)

</div>
