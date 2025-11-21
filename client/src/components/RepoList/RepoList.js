/**
 * REPO LIST COMPONENT - Repository Grid Display
 * ==============================================
 * This component displays a grid of repository cards with sorting functionality.
 * 
 * Main Functions:
 * - Renders repositories in a responsive grid layout
 * - Provides sorting options (updated, stars, name, forks)
 * - Displays repository stats (stars, forks, issues)
 * - Shows repository metadata (language, description, visibility)
 * - Handles click events to navigate to repository details page
 * - Displays special badges for private, forked, and archived repos
 * - Shows "no repositories" message when list is empty
 * 
 * Props:
 * - repos: Array of repository objects from GitHub API
 * - username: String username for navigation routing
 */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaCodeBranch, FaExclamationCircle, FaCode, FaLock, FaArchive } from 'react-icons/fa';
import '../../styles/components/RepoList.scss';

// ❌ DON'T: const RepoList = async ({ repos, username }) => {
// ✅ DO: const RepoList = ({ repos, username }) => {
const RepoList = ({ repos, username }) => {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState('updated');

  if (!repos || repos.length === 0) {
    return (
      <div className="repo-list">
        <div className="no-repos">
          <div className="no-repos-icon">📦</div>
          <h3>No repositories found</h3>
          <p>This user doesn't have any public repositories yet.</p>
        </div>
      </div>
    );
  }

  const handleRepoClick = (repoName) => {
    navigate(`/user/${username}/${repoName}`);
  };

  const sortedRepos = [...repos].sort((a, b) => {
    switch (sortBy) {
      case 'stars':
        return b.stargazers_count - a.stargazers_count;
      case 'forks':
        return b.forks_count - a.forks_count;
      case 'updated':
      default:
        return new Date(b.updated_at) - new Date(a.updated_at);
    }
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 1) return 'Updated today';
    if (diffDays < 2) return 'Updated yesterday';
    if (diffDays < 7) return `Updated ${diffDays} days ago`;
    if (diffDays < 30) return `Updated ${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `Updated ${Math.floor(diffDays / 30)} months ago`;
    return `Updated ${Math.floor(diffDays / 365)} years ago`;
  };

  return (
    <div className="repo-list">
      <div className="repo-list-header">
        <h2>
          Repositories 
          <span className="repo-count">({repos.length})</span>
        </h2>
        <div className="sort-controls">
          <label htmlFor="sort-select">Sort by:</label>
          <select 
            id="sort-select"
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="updated">Last Updated</option>
            <option value="stars">Most Stars</option>
            <option value="forks">Most Forks</option>
          </select>
        </div>
      </div>

      <div className="repos-grid">
        {sortedRepos.map((repo) => (
          <div
            key={repo.id}
            className={`repo-card ${repo.archived ? 'archived' : ''}`}
            onClick={() => handleRepoClick(repo.name)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleRepoClick(repo.name);
              }
            }}
          >
            {repo.archived && (
              <div className="archived-badge">
                <FaArchive aria-hidden="true" />
                Archived
              </div>
            )}

            <div className="repo-header">
              <h3 className="repo-name">
                <FaCode aria-hidden="true" />
                {repo.name}
              </h3>
              {repo.private && <span className="private-badge"><FaLock aria-hidden="true" /> Private</span>}
            </div>

            {repo.description && (
              <p className="repo-description">{repo.description}</p>
            )}

            {repo.topics && repo.topics.length > 0 && (
              <div className="repo-topics">
                {repo.topics.slice(0, 5).map((topic) => (
                  <span key={topic} className="topic-tag">
                    {topic}
                  </span>
                ))}
              </div>
            )}

            <div className="repo-footer">
              <div className="repo-stats">
                {repo.language && (
                  <span className="stat language">
                    <span style={{ color: '#f1e05a' }}>●</span>
                    {repo.language}
                  </span>
                )}
                <span className="stat stars">
                  <FaStar aria-hidden="true" />
                  {repo.stargazers_count}
                </span>
                <span className="stat forks">
                  <FaCodeBranch aria-hidden="true" />
                  {repo.forks_count}
                </span>
                {repo.open_issues_count > 0 && (
                  <span className="stat issues">
                    <FaExclamationCircle aria-hidden="true" />
                    {repo.open_issues_count}
                  </span>
                )}
              </div>
              <div className="repo-updated">
                {formatDate(repo.updated_at)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

RepoList.propTypes = {
  repos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      description: PropTypes.string,
      stargazers_count: PropTypes.number.isRequired,
      forks_count: PropTypes.number.isRequired,
      language: PropTypes.string,
      updated_at: PropTypes.string,
      topics: PropTypes.arrayOf(PropTypes.string),
      archived: PropTypes.bool,
      private: PropTypes.bool,
      open_issues_count: PropTypes.number,
    })
  ).isRequired,
  username: PropTypes.string.isRequired,
};

export default RepoList;