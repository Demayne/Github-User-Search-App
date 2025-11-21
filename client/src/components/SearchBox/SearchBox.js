/**
 * SEARCH BOX COMPONENT - GitHub Username Search Input
 * ===================================================
 * This reusable component provides a search input for GitHub usernames.
 * 
 * Main Functions:
 * - Renders an input field with search icon
 * - Handles form submission and validation
 * - Trims whitespace from search queries
 * - Shows loading spinner when search is in progress
 * - Clears input field after successful search
 * - Prevents empty searches
 * - Calls parent component's onSearch callback with search term
 * 
 * Props:
 * - onSearch: Function to call when search is submitted
 * - isLoading: Boolean indicating if search is in progress
 * - placeholder: Custom placeholder text for input field
 */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FaSearch, FaSpinner } from 'react-icons/fa';
import '../../styles/components/SearchBox.scss';

// ❌ DON'T: const SearchBox = async ({ onSearch, isLoading, placeholder }) => {
// ✅ DO: const SearchBox = ({ onSearch, isLoading, placeholder }) => {
const SearchBox = ({ onSearch, isLoading = false, placeholder = 'Search for a GitHub user' }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedSearch = searchTerm.trim();
    if (trimmedSearch) {
      onSearch(trimmedSearch);
    }
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <form className="search-box" onSubmit={handleSubmit}>
      <div className="search-container">
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            value={searchTerm}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={isLoading}
            aria-label="Search GitHub users"
          />
        </div>
        <button 
          type="submit" 
          className="search-button"
          disabled={isLoading || !searchTerm.trim()}
          aria-label="Search"
        >
          {isLoading ? (
            <>
              <FaSpinner className="spinner" aria-hidden="true" />
              Searching...
            </>
          ) : (
            'Search'
          )}
        </button>
      </div>
    </form>
  );
};

SearchBox.propTypes = {
  onSearch: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
  placeholder: PropTypes.string,
};

export default SearchBox;