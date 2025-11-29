
import React from 'react';
import type { GeneratedImage } from '../types';

interface LibraryProps {
  images: GeneratedImage[];
}

const Library: React.FC<LibraryProps> = ({ images }) => {
  if (images.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-700 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h2 className="text-2xl font-bold mb-2">Your Library is Empty</h2>
        <p className="text-gray-400">Start creating images in the Generator to see them here.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-8 text-white">My Library</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image) => (
          <div key={image.id} className="bg-gray-800 rounded-lg overflow-hidden group relative shadow-lg">
            <img src={image.url} alt={image.prompt} className="w-full h-64 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-sm text-gray-200 line-clamp-3">{image.prompt}</p>
              <a
                href={image.url}
                download={`beast-generator-${image.prompt.slice(0, 20).replace(/\s/g, '_')}.png`}
                className="mt-2 text-indigo-400 hover:text-indigo-300 text-xs font-semibold self-start"
              >
                Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Library;
