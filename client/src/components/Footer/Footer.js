/**
 * FOOTER COMPONENT - Application Footer
 * ======================================
 * This component renders the footer displayed at the bottom of all pages.
 * 
 * Main Functions:
 * - Displays copyright information with current year
 * - Shows tech stack information (React & Express)
 * - Provides link to GitHub API documentation
 * - Displays creator attribution
 * - Maintains consistent branding and information across all pages
 */

import React from 'react';
import { FaGithub, FaHeart, FaCode } from 'react-icons/fa';
import '../../styles/components/Footer.scss';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <p className="footer-text">
            <FaCode aria-hidden="true" /> Built with <FaHeart className="heart" aria-hidden="true" /> using React & Express
          </p>
        </div>
        
        <div className="footer-section">
          <p className="footer-text">
            Powered by <a 
              href="https://docs.github.com/en/rest" 
              target="_blank" 
              rel="noopener noreferrer"
              className="github-link"
            >
              <FaGithub aria-hidden="true" /> GitHub API
            </a>
          </p>
        </div>
        
        <div className="footer-section">
          <p className="footer-copyright">
            © {currentYear} GitHub Explorer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;