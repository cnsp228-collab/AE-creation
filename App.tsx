import React, { useState, useCallback } from 'react';
import { generateProductImage } from './services/geminiService';
import { THEMES } from './constants';
import type { Theme } from './types';
import ImageUploader from './components/ImageUploader';
import ThemeSelector from './components/ThemeSelector';
import ResultDisplay from './components/ResultDisplay';
import Loader from './components/Loader';
import { Header } from './components/Header';
import { ArrowRightIcon, SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const [productImage, setProductImage] = useState<string | null>(null);
  const [originalMimeType, setOriginalMimeType] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setProductImage(reader.result as string);
      setOriginalMimeType(file.type);
      setGeneratedImage(null); // Clear previous result
      setError(null);
    };
    reader.onerror = () => {
      setError("Erreur lors de la lecture du fichier. Veuillez réessayer.");
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!productImage || !selectedTheme || !originalMimeType) {
      setError("Veuillez télécharger une image et sélectionner un thème.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    // Extract base64 data from the data URL
    const base64Data = productImage.split(',')[1];

    try {
      const result = await generateProductImage(base64Data, originalMimeType, selectedTheme.prompt);
      if (result) {
        setGeneratedImage(`data:image/png;base64,${result}`);
      } else {
        setError("La génération d'image a échoué. L'API n'a retourné aucune image.");
      }
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de la communication avec l'API Gemini. Veuillez vérifier votre clé API et réessayer.");
    } finally {
      setIsLoading(false);
    }
  }, [productImage, selectedTheme, originalMimeType]);

  return (
    <div className="min-h-screen bg-[#F3F0E9] font-sans text-[#3A3A3A]">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-10 border border-black/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {/* Left Column: Uploader and Theme Selector */}
            <div className="flex flex-col space-y-8">
              <div>
                <h2 className="text-xl font-bold text-[#4A2E2C] mb-1">Étape 1: Téléchargez votre produit</h2>
                <p className="text-sm text-gray-600 mb-4">Choisissez une image claire de votre produit sur un fond neutre.</p>
                <ImageUploader onImageUpload={handleImageUpload} preview={productImage} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#4A2E2C] mb-1">Étape 2: Choisissez un décor</h2>
                <p className="text-sm text-gray-600 mb-4">Sélectionnez le style qui mettra le mieux en valeur votre produit.</p>
                <ThemeSelector themes={THEMES} selectedTheme={selectedTheme} onSelectTheme={setSelectedTheme} />
              </div>
            </div>

            {/* Right Column: Generation and Result */}
            <div className="flex flex-col space-y-8">
               <div>
                 <h2 className="text-xl font-bold text-[#4A2E2C] mb-1">Étape 3: Générez votre image</h2>
                 <p className="text-sm text-gray-600 mb-4">Cliquez pour laisser la magie opérer !</p>
                 <button
                    onClick={handleGenerateClick}
                    disabled={!productImage || !selectedTheme || isLoading}
                    className="w-full flex items-center justify-center text-lg font-semibold px-6 py-4 bg-[#D46B4B] text-white rounded-lg shadow-md hover:bg-[#C05C3F] disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
                  >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Génération en cours...
                        </>
                    ) : (
                       <>
                         <SparklesIcon className="w-6 h-6 mr-2"/>
                         Créer le shooting photo
                       </>
                    )}
                  </button>
               </div>
              <div className="flex-grow flex flex-col justify-center items-center bg-gray-50 rounded-lg p-4 border border-dashed">
                {error && <p className="text-red-600 font-medium bg-red-100 p-3 rounded-md">{error}</p>}
                
                {isLoading && <Loader />}

                {!isLoading && generatedImage && (
                  <ResultDisplay image={generatedImage} themeName={selectedTheme?.name || 'produit'} />
                )}

                {!isLoading && !generatedImage && (
                  <div className="text-center text-gray-500">
                    <ArrowRightIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                    <p className="font-semibold">Votre photo de produit apparaîtra ici.</p>
                    <p className="text-sm">Préparez-vous à être émerveillé.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
