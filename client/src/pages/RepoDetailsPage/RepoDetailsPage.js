/**
 * REPOSITORY DETAILS PAGE - GitHub Repository Information
 * ========================================================
 * This page displays detailed information about a specific GitHub repository.
 * 
 * Main Functions:
 * - Fetches repository details (description, stats, topics, etc.)
 * - Fetches recent commits (last 5 commits)
 * - Displays repository metadata (language, license, dates)
 * - Shows repository statistics (stars, forks, watchers, issues)
 * - Lists recent commits with author info and commit messages
 * - Provides breadcrumb navigation (Home > User > Repository)
 * - Links to GitHub repository and homepage
 * - Uses URL parameters :username and :repoName to identify the repository
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaCodeBranch, FaEye, FaExclamationCircle, FaCode, FaGithub, FaExternalLinkAlt, FaHome } from 'react-icons/fa';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import CommitList from '../../components/CommitList/CommitList';
import { getRepoDetails, getRepoCommits } from '../../services/api';
import '../../styles/pages/RepoDetailsPage.scss';

// ❌ DON'T: const RepoDetailsPage = async () => {
// ✅ DO: const RepoDetailsPage = () => {
const RepoDetailsPage = () => {
  const { username, repoName } = useParams();
  const [repoData, setRepoData] = useState(null);
  const [commits, setCommits] = useState([]);
  const [isLoadingRepo, setIsLoadingRepo] = useState(true);
  const [isLoadingCommits, setIsLoadingCommits] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRepoData = async () => {
      setIsLoadingRepo(true);
      setError(null);

      try {
        const data = await getRepoDetails(username, repoName);
        setRepoData(data);
      } catch (err) {
        setError(err.message || 'Failed to load repository data');
      } finally {
        setIsLoadingRepo(false);
      }
    };

    const fetchCommits = async () => {
      setIsLoadingCommits(true);

      try {
        const data = await getRepoCommits(username, repoName, 5);
        setCommits(data);
      } catch (err) {
        console.error('Failed to load commits:', err);
      } finally {
        setIsLoadingCommits(false);
      }
    };

    if (username && repoName) {
      fetchRepoData();
      fetchCommits();
    }
  }, [username, repoName]);

  if (error) {
    return (
      <div className="repo-details-page">
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (isLoadingRepo) {
    return (
      <div className="repo-details-page">
        <Loader message="Loading repository details..." />
      </div>
    );
  }

  if (!repoData) {
    return null;
  }

  const formatNumber = (num) => {
    if (typeof num !== 'number' || Number.isNaN(num)) return '0';
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const stats = [
    { 
      label: 'Stars', 
      value: repoData?.stargazers_count ?? 0, 
      icon: FaStar, 
      color: '#f1c40f' 
    },
    { 
      label: 'Forks', 
      value: repoData?.forks_count ?? 0, 
      icon: FaCodeBranch, 
      color: '#3498db' 
    },
    { 
      label: 'Watchers', 
      value: repoData?.watchers_count ?? 0, 
      icon: FaEye, 
      color: '#9b59b6' 
    },
    { 
      label: 'Issues', 
      value: repoData?.open_issues_count ?? 0, 
      icon: FaExclamationCircle, 
      color: '#e74c3c' 
    },
  ];

  return (
    <div className="repo-details-page">
      <div className="breadcrumb">
        <Link to="/" className="breadcrumb-link">
          <FaHome /> Home
        </Link>
        <span className="separator">/</span>
        <Link to={`/user/${username}`} className="breadcrumb-link">
          {username}
        </Link>
        <span className="separator">/</span>
        <span className="current" aria-label="Current repository">Repository</span>
      </div>

      <div className="repo-header-card">
        <div className="repo-title-section">
          <h1 className="repo-title">
            <FaGithub aria-hidden="true" />
            {repoData.name}
          </h1>
          {repoData.private && <span className="private-badge">Private</span>}
          {repoData.fork && <span className="fork-badge">Forked</span>}
          {repoData.archived && <span className="archived-badge">Archived</span>}
        </div>

        {repoData.description && (
          <p className="repo-description">{repoData.description}</p>
        )}

        <div className="repo-meta">
          {repoData.language && (
            <span className="meta-item language">
              <FaCode aria-hidden="true" />
              {repoData.language}
            </span>
          )}
          {repoData.license && (
            <span className="meta-item">
              License: {repoData.license.name}
            </span>
          )}
          <span className="meta-item">
            Created: {formatDate(repoData.created_at)}
          </span>
          <span className="meta-item">
            Updated: {formatDate(repoData.updated_at)}
          </span>
        </div>

        <div className="repo-links">
          <a
            href={repoData.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-link github-link"
          >
            <FaGithub aria-hidden="true" />
            View on GitHub
          </a>
          {repoData.homepage && (
            <a
              href={repoData.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-link homepage-link"
            >
              <FaExternalLinkAlt aria-hidden="true" />
              Visit Website
            </a>
          )}
        </div>

        {repoData.topics && repoData.topics.length > 0 && (
          <div className="repo-topics">
            <h3>Topics</h3>
            <div className="topics-list">
              {repoData.topics.map((topic) => (
                <span key={topic} className="topic-tag">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="stats-grid">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="stat-card">
            <Icon className="stat-icon" style={{ color }} aria-hidden="true" />
            <div className="stat-content">
              <span className="stat-value">{formatNumber(value)}</span>
              <span className="stat-label">{label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="commits-section">
        <h2 className="section-title">
          Recent Commits
          <span className="subtitle">(Last 5 commits)</span>
        </h2>
        {isLoadingCommits ? (
          <Loader message="Loading commits..." />
        ) : commits.length > 0 ? (
          <CommitList commits={commits} />
        ) : (
          <div className="no-commits">
            <p>No commits found for this repository.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RepoDetailsPage;