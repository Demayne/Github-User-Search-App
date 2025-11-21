/**
 * APP COMPONENT - Main Application Root
 * ======================================
 * This is the root component that sets up routing and layout for the entire application.
 * 
 * Main Functions:
 * - Configures React Router for navigation between pages
 * - Wraps all routes with ErrorBoundary for graceful error handling
 * - Provides consistent layout with Header and Footer on all pages
 * 
 * Routes:
 * - / - HomePage: Search for GitHub users
 * - /user/:username - UserDetailsPage: View user profile and repositories
 * - /user/:username/:repoName - RepoDetailsPage: View repository details and commits
 * - * - NotFound: 404 error page
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import HomePage from './pages/HomePage/HomePage';
import UserDetailsPage from './pages/UserDetailsPage/UserDetailsPage';
import RepoDetailsPage from './pages/RepoDetailsPage/RepoDetailsPage';
import NotFound from './pages/NotFound/NotFound';
import './styles/base.scss';
import './styles/App.scss';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="app-content">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/user/:username" element={<UserDetailsPage />} />
              <Route path="/user/:username/:repoName" element={<RepoDetailsPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;