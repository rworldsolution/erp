import React from 'react';
import SearchGlobal from './SearchGlobal';
import User from './User';

export default function Header({
  onToggleSidebar,
  searchQuery,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
  cartCount,
}) {
  return (
    <header className="header_ri">
      <div className="header-left">
        <button
          type="button"
          className="hamburger-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h14" />
            <path d="M4 12h10" />
            <path d="M4 17h14" />
          </svg>
        </button>
        <SearchGlobal searchQuery={searchQuery} onSearchChange={onSearchChange} />
      </div>
      <User darkMode={darkMode} onToggleDarkMode={onToggleDarkMode} cartCount={cartCount} />
    </header>
  );
}
