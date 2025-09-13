import React from 'react';

function CategoryTabs({ SelectedCategory, setSelectedCategory, counts }) {
  const categories = ["Starter", "Main Course", "Dessert", "Sides"];

  return (
    <div className="category-tabs">
      {categories.map(cat => (
        <button
          key={cat}
          className={SelectedCategory === cat ? "active" : ""}
          onClick={() => setSelectedCategory(cat)}
        >
          {cat} {counts[cat] || 0}
        </button>
      ))}
    </div>
  );
}

export default CategoryTabs;
