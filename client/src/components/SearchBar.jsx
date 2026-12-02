import { useState } from 'react';
import './SearchBar.css';

export default function SearchBar({ onSearch, placeholder = "Search..." }) {
  const [query, setQuery] = useState('');

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (onSearch) onSearch(value);
  };

  const handleClear = () => {
    setQuery('');
    if (onSearch) onSearch('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <form className="search-container" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>

        <input
          type="text"
          className="search-input"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder}
        />

        {query && (
          <button
            type="button"
            className="clear-btn"
            onClick={handleClear}
            aria-label="Clear search input"
          >
            ✕
          </button>
        )}
      </div>

      <button type="submit" className="search-submit-btn">
        Search
      </button>
    </form>
  );
}
