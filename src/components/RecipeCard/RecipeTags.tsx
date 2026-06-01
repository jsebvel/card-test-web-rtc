import React from 'react';
import { MAX_VISIBLE_TAGS, TAG_BORDER_RADIUS } from './constants';

interface RecipeTagsProps {
  tags: string[];
}

function RecipeTags({ tags }: RecipeTagsProps) {
  if (tags.length === 0) return null;

  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS);
  const remaining = tags.length - MAX_VISIBLE_TAGS;

  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {visibleTags.map((tag) => (
        <span
          key={tag}
          className="text-xs font-bold text-gray-600 bg-gray-200 px-3 py-1"
          style={{ borderRadius: TAG_BORDER_RADIUS }}
        >
          {tag}
        </span>
      ))}
      {remaining > 0 && (
        <span
          className="text-xs font-bold text-gray-500 bg-gray-200 px-3 py-1"
          style={{ borderRadius: TAG_BORDER_RADIUS }}
        >
          +{remaining}
        </span>
      )}
    </div>
  );
}

export default RecipeTags;
