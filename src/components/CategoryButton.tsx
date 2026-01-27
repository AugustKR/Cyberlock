'use client';

import React from 'react';

interface CategoryButtonProps {
  category: string;
  isSelected: boolean;
  isCompleted: boolean;
  testScore?: number;
  testMaxScore?: number;
  onClick: () => void;
}

export const CategoryButton: React.FC<CategoryButtonProps> = ({
  category,
  isSelected,
  isCompleted,
  testScore = 0,
  testMaxScore = 0,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`category-btn ${isSelected ? 'selected' : ''} ${
        isCompleted ? 'completed' : ''
      }`}
    >
      {isCompleted && <span className="check-mark">✓</span>}
      <span>{category.toUpperCase()}</span>
      {isCompleted && (
        <span className="category-score">
          {testScore}/{testMaxScore}
        </span>
      )}
    </button>
  );
};
