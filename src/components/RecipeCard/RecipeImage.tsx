import React from 'react';
import type { RecipeCardData } from './types';
import { IMAGE_HEIGHT, IMAGE_PADDING, IMAGE_BORDER_RADIUS } from './constants';

interface RecipeImageProps {
  data: RecipeCardData;
  isHover?: boolean;
}

function RecipeImage({ data, isHover = false }: RecipeImageProps) {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: IMAGE_HEIGHT, padding: IMAGE_PADDING }}>
      <img
        src={data.image}
        alt={data.imageAlt}
        loading={isHover ? 'lazy' : 'eager'}
        fetchPriority={isHover ? 'low' : 'high'}
        className="w-full h-full object-cover transition-opacity duration-500 rounded-xl"
        style={{ borderRadius: IMAGE_BORDER_RADIUS }}
      />
      {data.label && (
        <span className="absolute top-5 left-5 bg-white text-black text-xs font-semibold px-3 py-2 rounded-full shadow">
          {data.label}
        </span>
      )}
    </div>
  );
}

export default RecipeImage;
