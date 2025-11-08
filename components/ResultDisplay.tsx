import React from 'react';
import { DownloadIcon } from './Icons';

interface ResultDisplayProps {
  image: string;
  themeName: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ image, themeName }) => {
  return (
    <div className="w-full flex flex-col items-center space-y-4 animate-fade-in">
      <h3 className="text-lg font-bold text-[#4A2E2C]">Votre photo est prête !</h3>
      <div className="w-full aspect-square rounded-lg overflow-hidden shadow-lg border border-gray-200">
         <img src={image} alt={`Produit dans le décor ${themeName}`} className="w-full h-full object-cover" />
      </div>
      <a
        href={image}
        download={`produit-${themeName.toLowerCase().replace(/\s+/g, '-')}.png`}
        className="w-full flex items-center justify-center font-semibold px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
      >
        <DownloadIcon className="w-5 h-5 mr-2" />
        Télécharger l'image
      </a>
    </div>
  );
};

export default ResultDisplay;
