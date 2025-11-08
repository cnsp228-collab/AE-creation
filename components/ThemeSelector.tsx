import React from 'react';
import type { Theme } from '../types';
import { CheckCircleIcon } from './Icons';

interface ThemeSelectorProps {
  themes: Theme[];
  selectedTheme: Theme | null;
  onSelectTheme: (theme: Theme) => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ themes, selectedTheme, onSelectTheme }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {themes.map((theme) => (
        <div
          key={theme.id}
          onClick={() => onSelectTheme(theme)}
          className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200 ease-in-out ${
            selectedTheme?.id === theme.id ? 'border-[#D46B4B] scale-105 shadow-lg' : 'border-transparent hover:shadow-md'
          }`}
        >
          {selectedTheme?.id === theme.id && (
            <div className="absolute top-2 right-2 bg-[#D46B4B] text-white rounded-full p-1 z-10">
              <CheckCircleIcon className="w-5 h-5" />
            </div>
          )}
          <img src={theme.imageUrl} alt={theme.name} className="w-full h-24 object-cover" />
          <div className="p-3 bg-white/70">
            <h3 className="font-semibold text-sm text-[#4A2E2C] truncate">{theme.name}</h3>
            <p className="text-xs text-gray-600">{theme.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ThemeSelector;
