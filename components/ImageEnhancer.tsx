
import React, { useState, useCallback, useRef, ChangeEvent } from 'react';
import { enhanceImage, EnhancementType } from '../services/geminiService';
import type { GeneratedImage, ImageData } from '../types';
import ImageDisplay from './ImageDisplay';

interface ImageEnhancerProps {
  onEnhancementSuccess: (image: GeneratedImage) => void;
  credits: number;
  onRequireCredits: () => void;
}

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};

const ImageEnhancer: React.FC<ImageEnhancerProps> = ({ onEnhancementSuccess, credits, onRequireCredits }) => {
  const [enhancementType, setEnhancementType] = useState<EnhancementType>('enhance');
  const [uploadedImage, setUploadedImage] = useState<ImageData | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [enhancedImageUrl, setEnhancedImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = useCallback(async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
          setError("File is too large. Please upload an image under 4MB.");
          return;
      }
      try {
        const base64Data = await fileToBase64(file);
        setUploadedImage({ data: base64Data, mimeType: file.type });
        setUploadedImagePreview(URL.createObjectURL(file));
        setEnhancedImageUrl(null);
        setError(null);
      } catch (err) {
        setError("Failed to process image file.");
      }
    }
  }, []);

  const handleEnhance = async () => {
    if (!uploadedImage) {
      setError("Please upload an image to enhance.");
      return;
    }
    if (credits <= 0) {
      onRequireCredits();
      return;
    }

    setIsLoading(true);
    setError(null);
    setEnhancedImageUrl(null);

    try {
      const resultUrl = await enhanceImage(uploadedImage, enhancementType);
      if (resultUrl.startsWith('Error:')) {
          throw new Error(resultUrl.substring(7));
      }
      setEnhancedImageUrl(resultUrl);
      onEnhancementSuccess({
        id: new Date().toISOString(),
        url: resultUrl,
        prompt: `Enhanced image: ${enhancementType}`,
        createdAt: new Date(),
      });
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left side: Controls */}
            <div className="flex flex-col space-y-6">
                <h2 className="text-3xl font-bold text-white">Enhance Your Image</h2>
                
                {/* Enhancement Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">1. Choose Enhancement Type</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setEnhancementType('enhance')}
                      className={`p-4 rounded-lg border-2 text-left transition ${enhancementType === 'enhance' ? 'bg-indigo-900/50 border-indigo-500' : 'bg-gray-800 border-gray-600 hover:border-gray-500'}`}
                    >
                      <h3 className="font-bold text-white">Enhance Quality</h3>
                      <p className="text-sm text-gray-400">Improve resolution, fix blur, and sharpen details.</p>
                    </button>
                    <button 
                      onClick={() => setEnhancementType('colorize')}
                      className={`p-4 rounded-lg border-2 text-left transition ${enhancementType === 'colorize' ? 'bg-indigo-900/50 border-indigo-500' : 'bg-gray-800 border-gray-600 hover:border-gray-500'}`}
                    >
                       <h3 className="font-bold text-white">Colorize Photo</h3>
                       <p className="text-sm text-gray-400">Add realistic color to black & white images.</p>
                    </button>
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">2. Upload Your Image</label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center cursor-pointer hover:border-indigo-500 hover:bg-gray-800/50 transition"
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            accept="image/png, image/jpeg, image/webp"
                            className="hidden"
                        />
                        {uploadedImagePreview ? (
                             <div className="relative w-40 h-40 mx-auto">
                                <img src={uploadedImagePreview} alt="Upload preview" className="w-full h-full object-cover rounded"/>
                             </div>
                        ) : (
                            <div className="flex flex-col items-center text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                <p className="font-semibold">Click to upload</p>
                                <p className="text-xs">PNG, JPG, WEBP up to 4MB</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Enhance Button */}
                <button
                    onClick={handleEnhance}
                    disabled={isLoading || !uploadedImage}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg flex items-center justify-center"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Enhancing...
                        </>
                    ) : (
                        `Enhance Image (1 Credit)`
                    )}
                </button>
            </div>

            {/* Right side: Image Display */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl aspect-square flex items-center justify-center p-4">
                 <ImageDisplay
                    isLoading={isLoading}
                    imageUrl={enhancedImageUrl}
                    error={error}
                    prompt={enhancementType === 'enhance' ? 'Enhanced Image' : 'Colorized Image'}
                />
            </div>
        </div>
    </div>
  );
};

export default ImageEnhancer;
