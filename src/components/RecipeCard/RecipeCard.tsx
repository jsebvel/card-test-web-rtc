import React from 'react';
import RecipeImage from './RecipeImage';
import RecipeInfo from './RecipeInfo';
import RecipeTags from './RecipeTags';
import RecipeButton from './RecipeButton';
import type { RecipeCardProps } from './types';
import { MAX_CARD_WIDTH } from './constants';

function RecipeCard({
  image,
  imageAlt,
  label,
  title,
  description,
  time,
  calories,
  servings,
  tags = [],
  buttonText = 'Start cooking',
  hoverData,
  onButtonClick,
}: RecipeCardProps) {
  const hasHover = Boolean(hoverData);

  return (
    <div
      className={`group w-full bg-white rounded-2xl overflow-hidden shadow-lg ${hasHover ? 'cursor-pointer' : ''}`}
      style={{ maxWidth: MAX_CARD_WIDTH }}
    >
      <div className="relative">
        <div className={hasHover ? 'group-hover:opacity-0 group-hover:absolute transition-opacity duration-500' : ''}>
          <RecipeImage
            data={{ image, imageAlt, label, title, description, time, calories, servings, tags, buttonText }}
          />
        </div>
        {hasHover && hoverData && (
          <div className="opacity-0 absolute inset-0 group-hover:opacity-100 transition-opacity duration-500">
            <RecipeImage data={hoverData} isHover />
          </div>
        )}
      </div>

      <div>
        <div className={hasHover ? 'group-hover:opacity-0 group-hover:h-0 group-hover:overflow-hidden transition-opacity duration-500' : ''}>
          <div className="px-5 pt-4 pb-5">
            <h3 className="text-lg font-bold text-gray-900 leading-snug">{title}</h3>
            <p className="text-sm text-gray-400 mt-1 leading-relaxed">{description}</p>
            <RecipeInfo time={time} calories={calories} servings={servings} />
            <RecipeTags tags={tags} />
            <RecipeButton text={buttonText} onClick={onButtonClick} />
          </div>
        </div>

        {hasHover && hoverData && (
          <div className="opacity-0 h-0 overflow-hidden group-hover:opacity-100 group-hover:h-auto transition-opacity duration-500">
            <div className="px-5 pt-4 pb-5">
              <h3 className="text-lg font-bold text-gray-900 leading-snug">{hoverData.title}</h3>
              <p className="text-sm text-gray-400 mt-1 leading-relaxed">{hoverData.description}</p>
              <RecipeInfo time={hoverData.time} calories={hoverData.calories} servings={hoverData.servings} />
              <RecipeTags tags={hoverData.tags} />
              <RecipeButton text={hoverData.buttonText ?? 'Start cooking'} onClick={onButtonClick} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecipeCard;
