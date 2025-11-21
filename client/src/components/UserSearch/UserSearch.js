// client/src/components/UserSearch/UserSearch.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../..styles/components/UserSearch.scss'; // Import SCSS for styling

const UserSearch = () => {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username) navigate(`/users/${username}`);
  };

  return (
    // Form for searching GitHub users
    <form className="search-box" onSubmit={handleSubmit}>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Search for a GitHub user"
        className="search-input" // Input field for entering the username
      />
      <button type="submit" className="search-button">Search</button>
    </form>
  );
};

export default UserSearch;
