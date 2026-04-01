import React from 'react';

function FilterBar({ filter, onFilterChange }) {
  return (
    <div className="card filter-card">
      <label htmlFor="filter">Фильтр</label>
      <select
        id="filter"
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
      >
        <option value="all">Все</option>
        <option value="active">Только активные</option>
        <option value="done">Только выполненные</option>
      </select>
    </div>
  );
}

export default FilterBar;
