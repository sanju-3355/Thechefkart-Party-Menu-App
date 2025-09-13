import React from 'react';

function DishCard({ dish, onAddDish, onRemoveDish, isSelected, onViewIngredients }) {
  return (
    <div className="dish-card">
      <h3>{dish.name}</h3>
      <img src={dish.category.image} alt={dish.name} />
      <p>{dish.description}</p>
      <button onClick={() => onViewIngredients(dish)}>View Ingredients</button>
      <button onClick={() => isSelected ? onRemoveDish(dish.id) : onAddDish(dish.id)}>
        {isSelected ? 'Remove' : 'Add'}
      </button>
    </div>
  );
}

export default DishCard;
