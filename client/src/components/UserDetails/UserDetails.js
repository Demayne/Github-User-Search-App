/**
 * USER DETAILS COMPONENT - GitHub User Profile Card
 * =================================================
 * This component displays a user's GitHub profile information in a styled card.
 * 
 * Main Functions:
 * - Shows user avatar in a circular frame with gradient effect
 * - Displays user's name, username, and bio
 * - Shows metadata: location, company, website/blog
 * - Displays user statistics: followers, following, public repos count
 * - Shows account creation date
 * - Responsive layout: horizontal on desktop, stacked on mobile
 * 
 * Props:
 * - user: Object containing GitHub user data (login, avatar_url, name, bio, etc.)
 */

import React from 'react';
import PropTypes from 'prop-types';
import { FaMapMarkerAlt, FaBuilding, FaLink, FaUsers, FaBook,  } from 'react-icons/fa';
import '../../styles/components/UserDetails.scss';

// ❌ DON'T: const UserDetails = async ({ user }) => {
// ✅ DO: const UserDetails = ({ user }) => {
const UserDetails = ({ user }) => {
  if (!user) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="user-details">
      <div className="user-card">
        <div className="user-avatar-section">
          <div className="avatar-wrapper">
            <img src={user.avatar_url} alt={user.login} className="user-avatar" />
          </div>
        </div>
        
        <div className="user-info-section">
          <div className="user-header">
            <h1 className="user-name">{user.name ? `${user.name} (${user.login})` : user.login}</h1>
            <p className="user-username">@{user.login}</p>
          </div>
          
          {user.bio && <p className="user-bio">{user.bio}</p>}
          
          <div className="user-meta">
            {user.location && (
              <span className="meta-item">
                <FaMapMarkerAlt aria-hidden="true" />
                {user.location}
              </span>
            )}
            {user.company && (
              <span className="meta-item">
                <FaBuilding aria-hidden="true" />
                {user.company}
              </span>
            )}
            {user.blog && (
              <a 
                href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                target="_blank"
                rel="noopener noreferrer"
                className="meta-item link"
              >
                <FaLink aria-hidden="true" />
                {user.blog}
              </a>
            )}
          </div>

          <div className="user-stats">
            <div className="stat">
              <FaUsers aria-hidden="true" />
              <div className="stat-content">
                <span className="stat-value">{user.followers}</span>
                <span className="stat-label">Followers</span>
              </div>
            </div>
            <div className="stat">
              <FaUsers aria-hidden="true" />
              <div className="stat-content">
                <span className="stat-value">{user.following}</span>
                <span className="stat-label">Following</span>
              </div>
            </div>
            <div className="stat">
              <FaBook aria-hidden="true" />
              <div className="stat-content">
                <span className="stat-value">{user.public_repos}</span>
                <span className="stat-label">Repos</span>
              </div>
            </div>
          </div>

          <div className="user-joined">
            <span>Joined {formatDate(user.created_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

UserDetails.propTypes = {
  user: PropTypes.shape({
    login: PropTypes.string.isRequired,
    avatar_url: PropTypes.string.isRequired,
    name: PropTypes.string,
    bio: PropTypes.string,
    location: PropTypes.string,
    company: PropTypes.string,
    blog: PropTypes.string,
    followers: PropTypes.number.isRequired,
    following: PropTypes.number.isRequired,
    public_repos: PropTypes.number.isRequired,
    created_at: PropTypes.string.isRequired,
  }).isRequired,
};

export default UserDetails;