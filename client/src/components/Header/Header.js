/**
 * HEADER COMPONENT - Application Navigation Bar
 * ==============================================
 * This component renders the top navigation bar displayed on all pages.
 * 
 * Main Functions:
 * - Displays app title with GitHub icon
 * - Provides link to home page via clicking the logo/title
 * - Includes theme switcher for light/dark mode toggle
 * - Maintains consistent branding across all pages
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import '../../styles/components/Header.scss';

// ❌ DON'T: const Header = async () => {
// ✅ DO: const Header = () => {
const Header = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <Link to="/" className="app-title-link">
            <FaGithub className="github-icon" aria-hidden="true" />
            <h1>GitHub Explorer</h1>
          </Link>
        </div>
        <ThemeSwitcher />
      </div>
    </header>
  );
};

export default Header;