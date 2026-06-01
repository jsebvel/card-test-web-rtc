import React from 'react';
import RecipeCard from './components/RecipeCard';
import type { RecipeCardData } from './components/RecipeCard';

const defaultData: RecipeCardData = {
  image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  imageAlt: 'Creamy Garlic Tuscan Shrimp Pasta served on a white plate',
  label: 'Recipe of the day',
  title: 'Creamy Garlic Tuscan Shrimp Pasta',
  description:
    'A rich and creamy pasta dish loaded with garlic, sun-dried tomatoes, spinach, and tender shrimp in a Parmesan cream sauce.',
  time: 30,
  calories: 420,
  servings: 2,
  tags: ['Healthy', 'Lunch', 'Chicken', 'Gluten-Free'],
  buttonText: 'Start cooking',
};

const hoverData: RecipeCardData = {
  image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
  imageAlt: 'Classic Margherita Pizza with fresh basil and mozzarella',
  label: "Chef's pick",
  title: 'Classic Margherita Pizza',
  description:
    'Hand-tossed dough topped with San Marzano tomatoes, fresh mozzarella, basil, and a drizzle of extra virgin olive oil.',
  time: 45,
  calories: 680,
  servings: 4,
  tags: ['Italian', 'Dinner', 'Vegetarian'],
  buttonText: 'Start cooking',
};

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <RecipeCard
        {...defaultData}
        hoverData={hoverData}
        onButtonClick={() => console.log('Button clicked')}
      />
    </div>
  );
}

export default App;
