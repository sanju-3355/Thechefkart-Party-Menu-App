import React, { useState } from 'react';
import dishesData from './data/mockDishes';
import Filters from './components/Filters';
import DishList from './components/DishList';
import CategoryTabs from './components/CategoryTabs';
import SummaryBar from './components/SummaryBar';
import IngredientModal from './components/IngredientModal';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Main Course');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);

  // Filter dishes based on selected category, search term, and veg-only filter
  const filteredDishes = dishesData.filter(dish => {
    const matchesCategory = dish.mealType === selectedCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (vegFilter && dish.type !== "Veg") return false;
    if (nonVegFilter && dish.type !== "Non-Veg") return false;
    if (!vegFilter && !nonVegFilter) return true;
    if (vegFilter && dish.type === "Veg") return true;
    if (nonVegFilter && dish.type === "Non-Veg") return true;
    return matchesCategory && matchesSearch;
  });

  const counts = dishesData.reduce((acc, dish) => {
    if (!acc[dish.category]) acc[dish.category] = 0;
    if (selectedDishes.includes(dish.id)) acc[dish.category]++;
    return acc;
  }, {});

  const totalSelected = selectedDishes.length;

  const handleAddDish = (dishId) => {
    setSelectedDishes([...selectedDishes, dishId]);
  };

  const handleRemoveDish = (dishId) => {
    setSelectedDishes(selectedDishes.filter(id => id !== dishId));
  };

  const handleViewIngredients = (dish) => {
    setCurrentDish(dish);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentDish(null);
  };

  return (
    <div className="app-container">
      <h1>Party Menu Selection</h1>
      <CategoryTabs selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} counts={counts} />
      <Filters 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        vegFilter={vegFilter} setVegFilter={setVegFilter}
        nonVegFilter={nonVegFilter} setNonVegFilter={setNonVegFilter}
      />
      <DishList 
        dishes={filteredDishes}
        onAddDish={handleAddDish}
        onRemoveDish={handleRemoveDish}
        selectedDishes={selectedDishes}
        onViewIngredients={handleViewIngredients}
      />
      <SummaryBar totalSelected={totalSelected} />
      {isModalOpen && <IngredientModal dish={currentDish} onClose={handleCloseModal} />}
    </div>
  );
}

export default App;
