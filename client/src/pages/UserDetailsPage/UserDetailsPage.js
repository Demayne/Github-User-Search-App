/**
 * USER DETAILS PAGE - GitHub User Profile Display
 * ================================================
 * This page shows detailed information about a GitHub user and their repositories.
 * 
 * Main Functions:
 * - Fetches user profile data from GitHub API via backend
 * - Fetches user's public repositories
 * - Displays user avatar, bio, stats (followers, following, repos)
 * - Shows user metadata (location, company, website)
 * - Lists all public repositories in a searchable/sortable grid
 * - Handles loading states and error messages
 * - Uses URL parameter :username to determine which user to display
 */

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import RepoList from '../../components/RepoList/RepoList';
import UserDetails from '../../components/UserDetails/UserDetails';
import { getUserDetails, getUserRepos } from '../../services/api';
import '../../styles/pages/UserDetailsPage.scss';

const UserDetailsPage = () => {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!username) return;
      setIsLoading(true);
      setError(null);
      try {
        const [userData, reposData] = await Promise.all([
          getUserDetails(username),
          getUserRepos(username, { per_page: 50, sort: 'updated' }),
        ]);
        setUser(userData);
        setRepos(reposData);
      } catch (err) {
        setError(err.message || 'Failed to fetch user details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [username]);

  if (error) {
    return (
      <div className="user-details-page">
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="user-details-page">
        <Loader message="Loading user details..." />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="user-details-page">
      <UserDetails user={user} />
      <RepoList repos={repos} username={username} />
    </div>
  );
};

export default UserDetailsPage;