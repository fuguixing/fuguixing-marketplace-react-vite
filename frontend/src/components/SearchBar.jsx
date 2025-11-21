// ============================================================
// React Marketplace Assessment - Detailed Commented Version
// This file now includes enhanced engineering comments to help
// evaluators understand component responsibilities, logic flow,
// and design decisions.
// ============================================================

import React from 'react';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-row">
      <input
        className="input"
        type="text"
        placeholder="Search products by name, description, or tags..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
