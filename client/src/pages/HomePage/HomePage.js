/**
 * HOME PAGE - GitHub User Search Landing Page
 * ============================================
 * This is the main landing page where users can search for GitHub profiles.
 * 
 * Main Functions:
 * - Displays a search box for entering GitHub usernames
 * - Validates and submits search queries
 * - Stores recent searches in sessionStorage for quick access
 * - Navigates to user profile page on successful search
 * - Shows error messages for failed searches or invalid usernames
 * - Displays list of recent searches as quick access buttons
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';
import SearchBox from '../../components/SearchBox/SearchBox';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { searchUser } from '../../services/api';
import '../../styles/pages/HomePage.scss';

const HomePage = () => {
  const [error, setError] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = sessionStorage.getItem('github-explorer-recent');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading recent searches:', e);
      }
    }
  }, []);

  const saveRecentSearch = (username) => {
    const updated = [username, ...recentSearches.filter(u => u !== username)].slice(0, 5);
    setRecentSearches(updated);
    sessionStorage.setItem('github-explorer-recent', JSON.stringify(updated));
  };

  const handleSearch = async (username) => {
    if (!username || username.trim().length === 0) {
      setError('Please enter a GitHub username');
      return;
    }

    setError(null);
    setIsSearching(true);

    try {
      await searchUser(username);
      saveRecentSearch(username);
      navigate(`/user/${username}`);
    } catch (err) {
      setError(err.message || 'User not found. Please try another username.');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="home-page">
      <FaGithub className="github-watermark" aria-hidden="true" />
      
      <div className="hero-section">
        <div className="hero-badge">
          <span className="badge-text">🚀 Explore the GitHub Universe</span>
        </div>
        <h2 className="hero-title">Discover GitHub Profiles</h2>
        <p className="hero-subtitle">
          Search for any GitHub user to explore their profile, repositories, and contribution history
        </p>
      </div>
      
      <SearchBox 
        onSearch={handleSearch} 
        isLoading={isSearching}
      />
      
      {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}

      {recentSearches.length > 0 && (
        <div className="recent-searches">
          <h3>Recent Searches</h3>
          <div className="recent-list">
            {recentSearches.map((username) => (
              <button
                key={username}
                onClick={() => handleSearch(username)}
                className="recent-item"
                disabled={isSearching}
              >
                {username}
              </button>
            ))}
          </div>
        </div>
      )}
      
      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">👤</div>
          <h3>User Profiles</h3>
          <p>View comprehensive GitHub user information, bio, location, and statistics</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📦</div>
          <h3>Repositories</h3>
          <p>Browse through all public repositories with detailed metrics and insights</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>Commit History</h3>
          <p>Explore the last 5 commits with messages, authors, and timestamps</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;