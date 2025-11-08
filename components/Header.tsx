import React from 'react';
import { CameraIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10 border-b border-black/5">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-[#D46B4B] rounded-full">
             <CameraIcon className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#4A2E2C]">
            Générateur de Shooting Produit Africain
          </h1>
        </div>
      </div>
    </header>
  );
};
