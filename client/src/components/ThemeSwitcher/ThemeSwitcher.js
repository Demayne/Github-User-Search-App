/**
 * THEME SWITCHER COMPONENT - Light/Dark Mode Toggle
 * ==================================================
 * This component allows users to switch between light and dark themes.
 * 
 * Main Functions:
 * - Toggles between light and dark color schemes
 * - Persists theme preference to localStorage
 * - Updates the data-theme attribute on document root
 * - Displays sun icon for light mode, moon icon for dark mode
 * - Loads saved theme preference on component mount
 * - Applies smooth transitions when switching themes
 */

import React, { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import '../../styles/components/ThemeSwitcher.scss';

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('github-explorer-theme');
    return savedTheme || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('github-explorer-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-switcher"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <div className="icon-wrapper">
        <FaSun className={`icon sun ${theme === 'light' ? 'active' : ''}`} aria-hidden="true" />
        <FaMoon className={`icon moon ${theme === 'dark' ? 'active' : ''}`} aria-hidden="true" />
      </div>
      <span className="sr-only">
        {theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      </span>
    </button>
  );
};

export default ThemeSwitcher;