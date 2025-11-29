
import React, { useState, useCallback, useRef, ChangeEvent } from 'react';
import { generateImage } from '../services/geminiService';
import type { GeneratedImage, ImageData } from '../types';
import ImageDisplay from './ImageDisplay';

interface ImageGeneratorProps {
  onGenerationSuccess: (image: GeneratedImage) => void;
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


const ImageGenerator: React.FC<ImageGeneratorProps> = ({ onGenerationSuccess, credits, onRequireCredits }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [uploadedImage, setUploadedImage] = useState<ImageData | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = useCallback(async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit for Gemini API
          setError("File is too large. Please upload an image under 4MB.");
          return;
      }
      try {
        const base64Data = await fileToBase64(file);
        setUploadedImage({ data: base64Data, mimeType: file.type });
        setUploadedImagePreview(URL.createObjectURL(file));
        setError(null);
      } catch (err) {
        setError("Failed to process image file.");
      }
    }
  }, []);
  
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt.");
      return;
    }
    if (credits <= 0) {
      onRequireCredits();
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const resultUrl = await generateImage(prompt, uploadedImage ?? undefined);
      if (resultUrl.startsWith('Error:')) {
          throw new Error(resultUrl.substring(7));
      }
      setGeneratedImageUrl(resultUrl);
      onGenerationSuccess({
        id: new Date().toISOString(),
        url: resultUrl,
        prompt: prompt,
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
                <h2 className="text-3xl font-bold text-white">Create your masterpiece</h2>
                
                {/* Prompt input */}
                <div>
                    <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">1. Describe what you want to create</label>
                    <textarea
                        id="prompt"
                        rows={4}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., A photorealistic image of a majestic lion wearing a crown, sitting on a throne in a futuristic city"
                        className="w-full bg-gray-800 border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    />
                </div>

                {/* Image Upload */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">2. (Optional) Add a reference image</label>
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                            Upload Image
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            accept="image/png, image/jpeg, image/webp"
                            className="hidden"
                        />
                        {uploadedImagePreview && <span className="text-sm text-gray-400">Image selected.</span>}
                    </div>
                </div>
                 {uploadedImagePreview && (
                    <div className="relative w-40 h-40 border-2 border-dashed border-gray-600 rounded-lg p-2">
                        <img src={uploadedImagePreview} alt="Upload preview" className="w-full h-full object-cover rounded"/>
                        <button 
                            onClick={() => { setUploadedImage(null); setUploadedImagePreview(null); }}
                            className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 w-7 h-7 flex items-center justify-center hover:bg-red-700 transition"
                            aria-label="Remove image"
                        >
                            &times;
                        </button>
                    </div>
                )}

                {/* Generate Button */}
                <button
                    onClick={handleGenerate}
                    disabled={isLoading || !prompt.trim()}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg flex items-center justify-center"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating...
                        </>
                    ) : (
                        `Generate (1 Credit)`
                    )}
                </button>
            </div>

            {/* Right side: Image Display */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl aspect-square flex items-center justify-center p-4">
                 <ImageDisplay
                    isLoading={isLoading}
                    imageUrl={generatedImageUrl}
                    error={error}
                    prompt={prompt}
                />
            </div>
        </div>
    </div>
  );
};

export default ImageGenerator;
