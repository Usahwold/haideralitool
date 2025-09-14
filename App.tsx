
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import ImageDisplay from './components/ImageDisplay';
import { transformImage } from './services/geminiService';
import { Style } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPrompt, setCurrentPrompt] = useState<string>('');

  const handleImageUpload = (file: File) => {
    setOriginalImage(file);
    setGeneratedImage(null);
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleStyleSelect = (style: Style) => {
    setCurrentPrompt(style.prompt);
  };
  
  const handleCustomPromptChange = (prompt: string) => {
    setCurrentPrompt(prompt);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!originalImage || !currentPrompt) {
      setError("Please upload an image and select a style or enter a custom prompt.");
      return;
    }

    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);

    try {
      const result = await transformImage(originalImage, currentPrompt);
      if (result) {
        setGeneratedImage(`data:image/jpeg;base64,${result}`);
      } else {
        setError("Failed to generate image. The model did not return an image.");
      }
    } catch (e: unknown) {
        if (e instanceof Error) {
            console.error(e);
            setError(`An error occurred: ${e.message}`);
        } else {
            console.error("An unknown error occurred:", e);
            setError("An unknown error occurred during image generation.");
        }
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, currentPrompt]);

  const canGenerate = originalImage !== null && currentPrompt.trim() !== '' && !isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            <ImageUploader onImageUpload={handleImageUpload} preview={originalImagePreview} />
            <StyleSelector 
              onStyleSelect={handleStyleSelect}
              onCustomPromptChange={handleCustomPromptChange} 
              customPrompt={currentPrompt}
            />
            <button
              onClick={handleGenerateClick}
              disabled={!canGenerate}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out flex items-center justify-center shadow-lg transform hover:scale-105 disabled:transform-none"
            >
              {isLoading ? (
                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Generate Transformation'
              )}
            </button>
            {error && <p className="text-red-400 text-sm mt-2 bg-red-900/50 p-3 rounded-md">{error}</p>}
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <ImageDisplay
              originalImage={originalImagePreview}
              generatedImage={generatedImage}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
