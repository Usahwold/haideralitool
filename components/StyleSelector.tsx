
import React, { useState } from 'react';
import { STYLE_CATEGORIES } from '../constants';
import { Style } from '../types';
import ChevronDownIcon from './icons/ChevronDownIcon';
import ChevronUpIcon from './icons/ChevronUpIcon';

interface StyleSelectorProps {
  onStyleSelect: (style: Style) => void;
  onCustomPromptChange: (prompt: string) => void;
  customPrompt: string;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ onStyleSelect, onCustomPromptChange, customPrompt }) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(STYLE_CATEGORIES[0].name);

  const toggleCategory = (categoryName: string) => {
    setActiveCategory(activeCategory === categoryName ? null : categoryName);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-3 text-indigo-300">2. Choose a Style</h2>
      <div className="space-y-2">
        {STYLE_CATEGORIES.map((category) => (
          <div key={category.name} className="border border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleCategory(category.name)}
              className="w-full text-left p-3 flex justify-between items-center bg-gray-700/50 hover:bg-gray-700 transition-colors"
            >
              <span className="font-medium">{category.name}</span>
              {activeCategory === category.name ? <ChevronUpIcon /> : <ChevronDownIcon />}
            </button>
            {activeCategory === category.name && (
              <div className="p-3 grid grid-cols-2 gap-2 bg-gray-800">
                {category.styles.map((style) => (
                  <button
                    key={style.name}
                    onClick={() => onStyleSelect(style)}
                    className="text-sm text-left p-2 rounded-md bg-gray-700 hover:bg-indigo-600 hover:text-white transition-colors focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  >
                    {style.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
         <div className="border border-gray-700 rounded-lg overflow-hidden">
            <h3 className="w-full text-left p-3 font-medium bg-gray-700/50">Or Create a Custom Style</h3>
            <div className="p-3 bg-gray-800">
                <textarea
                    value={customPrompt}
                    onChange={(e) => onCustomPromptChange(e.target.value)}
                    placeholder="e.g., An astronaut floating in space with Earth in the background."
                    className="w-full h-24 p-2 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-sm text-gray-200"
                />
            </div>
        </div>
      </div>
    </div>
  );
};

export default StyleSelector;
