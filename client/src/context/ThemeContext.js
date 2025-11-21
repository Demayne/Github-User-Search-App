/**
 * THEME CONTEXT - React Context for Theme Management
 * ===================================================
 * This context provides theme state and functions to the entire application.
 * 
 * Main Functions:
 * - Creates React Context for sharing theme state across components
 * - Provides useTheme hook for consuming theme in any component
 * - ThemeProvider component wraps app to provide theme context
 * - Manages theme state (light/dark)
 * - Persists theme to localStorage
 * - Updates document attribute for CSS variable switching
 * 
 * Usage:
 * - Wrap app in <ThemeProvider> at root level
 * - Use useTheme() hook in any component to access theme state/functions
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Check localStorage first, then system preference
    const savedTheme = localStorage.getItem('github-explorer-theme');
    if (savedTheme) {
      return savedTheme;
    }
    
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    
    return 'light';
  });

  useEffect(() => {
    // Update document attribute
    document.documentElement.setAttribute('data-theme', theme);
    // Save to localStorage
    localStorage.setItem('github-explorer-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};