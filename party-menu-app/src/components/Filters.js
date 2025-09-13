import React from 'react';

function Filters({ searchTerm, setSearchTerm, vegFilter, setVegFilter, nonVegFilter, setNonVegFilter }) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search dish for your party..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <label>
        <input type="checkbox" checked={vegFilter} onChange={() => setVegFilter(!vegFilter)} />
        Veg
      </label>
      <label>
        <input type="checkbox" checked={nonVegFilter} onChange={() => setNonVegFilter(!nonVegFilter)} />
        Non-Veg
      </label>
    </div>
  );
}

export default Filters;
