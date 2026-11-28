import React from 'react';

export default function SearchGlobal({ searchQuery, onSearchChange }) {
  return (
    <div className="header-search-box">
      <span className="header-search-icon" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </span>
      <input
        type="search"
        className="header-search-input"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search dashboard"
      />
    </div>
  );
}
