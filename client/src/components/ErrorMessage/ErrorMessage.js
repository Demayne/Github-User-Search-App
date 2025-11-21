import React from 'react';
import PropTypes from 'prop-types';
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import '../../styles/components/ErrorMessage.scss';

/**
 * ERROR MESSAGE COMPONENT - User-Friendly Error Display
 * ======================================================
 * This component displays error messages in a styled, dismissible alert box.
 * 
 * Main Functions:
 * - Shows error icon with message text
 * - Provides optional dismiss button to close the error
 * - Supports different variants (error, warning, info)
 * - Returns null if no message is provided
 * - Calls onDismiss callback when close button is clicked
 * 
 * Props:
 * - message: String error message to display
 * - onDismiss: Optional callback function when error is dismissed
 * - variant: String type of message ('error', 'warning', 'info')
 */

const ErrorMessage = ({ message, onDismiss, variant = 'error' }) => {
  if (!message) return null;

  return (
    <div 
      className={`error-message ${variant}`} 
      aria-live="assertive"
    >
      <div className="error-icon">
        <FaExclamationTriangle aria-hidden="true" />
      </div>
      <div className="error-content">
        {variant === 'error' && (
          <p className="error-title">Oops! Something went wrong.</p>
        )}
        <p className="error-text">{message}</p>
      </div>
      {onDismiss && (
        <button 
          className="error-close" 
          onClick={onDismiss} 
          aria-label="Dismiss error"
          type="button"
        >
          <FaTimes aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

ErrorMessage.propTypes = {
  message: PropTypes.string,
  onDismiss: PropTypes.func,
  variant: PropTypes.oneOf(['error', 'warning', 'info']),
};

ErrorMessage.defaultProps = {
  variant: 'error',
};

export default ErrorMessage;