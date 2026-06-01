import React from 'react';
import { Clock, Flame, Users } from 'lucide-react';

interface RecipeInfoProps {
  time: number;
  calories: number;
  servings: number;
}

function RecipeInfo({ time, calories, servings }: RecipeInfoProps) {
  return (
    <div className="flex items-center justify-between border-t border-b border-gray-200 py-3 mt-4 text-sm text-gray-500">
      <div className="flex items-center gap-1.5">
        <Clock className="w-4 h-4" />
        <span>{time} min</span>
      </div>
      <div className="flex items-center gap-1.5 border-l border-r border-gray-200 px-4">
        <Flame className="w-4 h-4" />
        <span>{calories} cal</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Users className="w-4 h-4" />
        <span>{servings} servings</span>
      </div>
    </div>
  );
}

export default RecipeInfo;
