'use client';

import { categories } from '@/data/categories';

export default function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map(category => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-2 ${
            selectedCategory === category.id
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          <span className="text-lg">{category.icon}</span>
          {category.name}
        </button>
      ))}
    </div>
  );
}