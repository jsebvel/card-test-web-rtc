import React from 'react';

interface RecipeButtonProps {
  text: string;
  onClick?: () => void;
}

function RecipeButton({ text, onClick }: RecipeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full mt-5 py-3 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 hover:from-gray-800 hover:via-gray-700 hover:to-gray-800 transition-all"
    >
      {text}
    </button>
  );
}

export default RecipeButton;
