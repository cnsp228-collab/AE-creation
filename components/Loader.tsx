import React from 'react';
import { MagicWandIcon } from './Icons';

const Loader: React.FC = () => {
    const messages = [
        "Arrangement de l'éclairage...",
        "Préparation de la scène...",
        "Capture de la photo parfaite...",
        "Ajout des touches finales..."
    ];
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            index = (index + 1) % messages.length;
            setMessage(messages[index]);
        }, 2500);

        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center text-gray-600 space-y-4">
      <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-dashed border-gray-300 rounded-full animate-spin"></div>
          <div className="absolute inset-2 border-4 border-transparent border-t-[#D46B4B] rounded-full animate-spin-slow"></div>
          <MagicWandIcon className="w-10 h-10 text-[#D46B4B] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
      </div>
      <p className="font-semibold text-lg">Création en cours</p>
      <p className="text-sm transition-opacity duration-500">{message}</p>
    </div>
  );
};

export default Loader;
