
import React from 'react';

interface ImageDisplayProps {
  originalImage: string | null;
  generatedImage: string | null;
  isLoading: boolean;
}

const ImageCard: React.FC<{ imageUrl: string | null; title: string; isLoading?: boolean }> = ({ imageUrl, title, isLoading = false }) => {
  return (
    <div className="w-full bg-gray-800 rounded-lg shadow-xl overflow-hidden aspect-square flex flex-col">
      <h3 className="text-center py-2 text-lg font-semibold bg-gray-700/50">{title}</h3>
      <div className="flex-grow flex items-center justify-center p-4 relative">
        {isLoading ? (
          <div className="flex flex-col items-center text-center text-gray-400">
             <svg className="animate-spin h-10 w-10 text-indigo-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="font-semibold text-lg">Generating your image...</p>
            <p className="text-sm">This may take a moment. The AI is working its magic!</p>
          </div>
        ) : imageUrl ? (
          <img src={imageUrl} alt={title} className="object-contain max-w-full max-h-full rounded-md" />
        ) : (
          <div className="text-gray-500 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="mt-2">{title} will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};


const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalImage, generatedImage, isLoading }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
      <ImageCard imageUrl={originalImage} title="Original" />
      <ImageCard imageUrl={generatedImage} title="Transformed" isLoading={isLoading} />
    </div>
  );
};

export default ImageDisplay;
