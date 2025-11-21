/**
 * NOT FOUND PAGE - 404 Error Page
 * ================================
 * This page is displayed when users navigate to a route that doesn't exist.
 * 
 * Main Functions:
 * - Shows 404 error message with GitHub icon
 * - Displays user-friendly error explanation
 * - Provides navigation buttons to return to home page
 * - Offers link to start a new search
 * - Styled consistently with the rest of the application
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaSearch, FaGithub } from 'react-icons/fa';
import '../../styles/pages/NotFound.scss';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <FaGithub className="not-found-icon" aria-hidden="true" />
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Page Not Found</h2>
        <p className="not-found-text">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="action-button primary">
            <FaHome aria-hidden="true" />
            Back to Home
          </Link>
          <Link to="/" className="action-button secondary">
            <FaSearch aria-hidden="true" />
            Search Users
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;