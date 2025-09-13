import React from 'react';
import DishCard from './DishCard';

function DishList({ dishes, onAddDish, onRemoveDish, selectedDishes, onViewIngredients }) {
  return (
    <div className="dish-list">
      {dishes.length === 0 && <p>No dishes found.</p>}
      {dishes.map((dish, index) => (
        <DishCard 
          key={dish.id || `${dish.name}-${index}`}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
}

export default DishList;
