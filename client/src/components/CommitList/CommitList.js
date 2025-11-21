/**
 * COMMIT LIST COMPONENT - Repository Commit History
 * ==================================================
 * This component displays a list of recent commits for a repository.
 * 
 * Main Functions:
 * - Renders commit cards in a vertical list
 * - Displays commit message and SHA hash (truncated to 7 characters)
 * - Shows commit author avatar, name, and timestamp
 * - Formats dates as relative time (e.g., "2 days ago") or absolute date
 * - Provides link to view full commit on GitHub
 * - Shows "no commits" message when list is empty
 * 
 * Props:
 * - commits: Array of commit objects from GitHub API
 */

import React from 'react';
import PropTypes from 'prop-types';
import { FaGitAlt, FaUser, FaClock, FaExternalLinkAlt } from 'react-icons/fa';
import '../../styles/components/CommitList.scss'; // ✅ Import from styles folder

const CommitList = ({ commits }) => {
  if (!commits || commits.length === 0) {
    return (
      <div className="commit-list">
        <p className="no-commits">No commits available</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 1) return 'Today';
    if (diffDays < 2) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  const getCommitMessage = (message) => {
    const lines = message.split('\n');
    return {
      title: lines[0],
      description: lines.slice(1).join('\n').trim(),
    };
  };

  return (
    <div className="commit-list">
      {commits.map((commit) => {
        const { title, description } = getCommitMessage(commit.commit.message);
        
        return (
          <div key={commit.sha} className="commit-card">
            <div className="commit-header">
              <div className="commit-avatar">
                {commit.author ? (
                  <img
                    src={commit.author.avatar_url}
                    alt={commit.author.login}
                    className="avatar-img"
                  />
                ) : (
                  <div className="avatar-placeholder">
                    <FaUser />
                  </div>
                )}
              </div>
              
              <div className="commit-info">
                <div className="commit-title">
                  <FaGitAlt className="git-icon" aria-hidden="true" />
                  <h3>{title}</h3>
                </div>
                
                <div className="commit-meta">
                  <span className="commit-author">
                    <FaUser aria-hidden="true" />
                    {commit.author ? (
                      <a
                        href={commit.author.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="author-link"
                      >
                        {commit.commit.author.name}
                      </a>
                    ) : (
                      <span>{commit.commit.author.name}</span>
                    )}
                  </span>
                  
                  <span className="commit-date">
                    <FaClock aria-hidden="true" />
                    {formatDate(commit.commit.author.date)}
                  </span>
                </div>
              </div>

              <a
                href={commit.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="commit-link"
                aria-label="View commit on GitHub"
              >
                <FaExternalLinkAlt />
              </a>
            </div>

            {description && (
              <div className="commit-description">
                <p>{description}</p>
              </div>
            )}

            <div className="commit-sha">
              <code>{commit.sha.substring(0, 7)}</code>
            </div>
          </div>
        );
      })}
    </div>
  );
};

CommitList.propTypes = {
  commits: PropTypes.arrayOf(
    PropTypes.shape({
      sha: PropTypes.string.isRequired,
      commit: PropTypes.shape({
        message: PropTypes.string.isRequired,
        author: PropTypes.shape({
          name: PropTypes.string.isRequired,
          date: PropTypes.string.isRequired,
        }).isRequired,
      }).isRequired,
      author: PropTypes.shape({
        login: PropTypes.string,
        avatar_url: PropTypes.string,
        html_url: PropTypes.string,
      }),
      html_url: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default CommitList;