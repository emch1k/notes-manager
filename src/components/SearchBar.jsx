import React from 'react';

function SearchBar({ search, onSearchChange }) {
  return (
    <div className="card search-card">
      <label htmlFor="search">Поиск</label>
      <input
        id="search"
        type="text"
        placeholder="Искать по заголовку, тексту или категории"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
