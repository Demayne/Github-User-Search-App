/**
 * LOADER COMPONENT - Loading State Indicator
 * ===========================================
 * This component displays a loading spinner with optional message.
 * 
 * Main Functions:
 * - Shows animated spinner icon or GitHub icon based on variant
 * - Displays customizable loading message
 * - Provides visual feedback during async operations
 * - Centers content vertically and horizontally
 * 
 * Props:
 * - message: String to display below the spinner (default: 'Loading...')
 * - variant: 'default' for spinner or 'github' for GitHub icon animation
 */

import React from 'react';
import PropTypes from 'prop-types';
import { FaSpinner, FaGithub } from 'react-icons/fa';
import '../../styles/components/Loader.scss';

const Loader = ({ message = 'Loading...', variant = 'default' }) => {
  return (
    <div className={`loader loader-container ${variant}`}>
      <div className="loader-content">
        {variant === 'github' ? (
          <FaGithub className="loader-icon github-pulse" aria-hidden="true" />
        ) : (
          <FaSpinner className="loader-icon spinner" aria-hidden="true" />
        )}
        <p className="loader-message">{message}</p>
        <div className="loader-dots">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>
    </div>
  );
};

Loader.propTypes = {
  message: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'github']),
};

export default Loader;