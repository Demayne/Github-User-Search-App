/**
 * ERROR BOUNDARY COMPONENT - React Error Handler
 * ===============================================
 * This class component catches JavaScript errors in child components.
 * 
 * Main Functions:
 * - Catches rendering errors in the component tree
 * - Prevents entire app from crashing due to component errors
 * - Displays user-friendly error message instead of blank screen
 * - Logs error details to console for debugging
 * - Uses React lifecycle methods: getDerivedStateFromError, componentDidCatch
 * 
 * Usage:
 * Wrap components in <ErrorBoundary> to handle their errors gracefully
 */

import React from 'react';
import PropTypes from 'prop-types';
import ErrorMessage from '../ErrorMessage/ErrorMessage';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <ErrorMessage message={this.props.fallbackMessage || 'Something went wrong rendering this section.'} />
        </div>
      );
    }
    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node,
  fallbackMessage: PropTypes.string,
};

export default ErrorBoundary;