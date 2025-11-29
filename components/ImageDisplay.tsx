
import React from 'react';

interface ImageDisplayProps {
  isLoading: boolean;
  imageUrl: string | null;
  error: string | null;
  prompt: string;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ isLoading, imageUrl, error, prompt }) => {
  if (isLoading) {
    return (
      <div className="text-center text-gray-400">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400 mx-auto mb-4"></div>
        <p className="font-semibold">Generating your vision...</p>
        <p className="text-sm">This may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 bg-red-900/50 p-6 rounded-lg">
        <h3 className="font-bold text-lg mb-2">Generation Failed</h3>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  if (imageUrl) {
    return (
      <div className="w-full h-full relative group">
        <img src={imageUrl} alt={prompt} className="w-full h-full object-contain rounded-lg" />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <a
            href={imageUrl}
            download={`beast-generator-${prompt.slice(0, 20).replace(/\s/g, '_')}.png`}
            className="bg-white text-gray-900 font-bold py-2 px-4 rounded-full hover:bg-gray-200 transition-colors flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Download HD
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-700 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      <p className="font-semibold">Your generated image will appear here.</p>
      <p className="text-sm">Enter a prompt and click "Generate".</p>
    </div>
  );
};

export default ImageDisplay;
