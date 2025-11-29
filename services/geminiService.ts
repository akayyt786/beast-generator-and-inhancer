

import { GoogleGenAI } from "@google/genai";
import type { ImageData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY environment variable not set. Please set it to use the Gemini API.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateImage = async (prompt: string, uploadedImage?: ImageData): Promise<string> => {
    if (!API_KEY) {
        throw new Error("API key is not configured. Cannot call Gemini API.");
    }
    
    try {
        const parts = [];
        if (uploadedImage) {
            parts.push({
                inlineData: {
                    data: uploadedImage.data,
                    mimeType: uploadedImage.mimeType,
                },
            });
        }
        parts.push({ text: prompt });

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                const base64EncodeString: string = part.inlineData.data;
                const mimeType = part.inlineData.mimeType;
                // FIX: Corrected typo in variable name from base664EncodeString to base64EncodeString.
                return `data:${mimeType};base64,${base64EncodeString}`;
            }
        }
        
        throw new Error("No image was generated. The model might have returned text instead.");

    } catch (error) {
        console.error("Error generating image with Gemini:", error);
        if (error instanceof Error) {
            return `Error: ${error.message}`;
        }
        return "An unknown error occurred during image generation.";
    }
};


export type EnhancementType = 'enhance' | 'colorize';

export const enhanceImage = async (uploadedImage: ImageData, type: EnhancementType): Promise<string> => {
    if (!API_KEY) {
        throw new Error("API key is not configured. Cannot call Gemini API.");
    }
    
    let prompt = '';
    switch (type) {
        case 'enhance':
            prompt = "Act as a professional photo restoration and enhancement tool. Your task is to significantly improve the quality of the provided image. Focus on these key areas: 1. Sharpening: Remove all blurriness and make the details crisp and clear. 2. Denoising: Eliminate any grain or digital noise. 3. Upscaling: Increase the resolution and detail to create a high-definition result. 4. Artifact Removal: Clean up any compression artifacts. The final output should be a dramatically improved, photorealistic version of the original image. Do not add any new elements or change the content of the image; only enhance its quality.";
            break;
        case 'colorize':
            prompt = "Colorize this black and white photograph with realistic, vibrant, and contextually appropriate colors. Pay attention to details and textures to create a natural look.";
            break;
    }

    try {
        const parts = [
            {
                inlineData: {
                    data: uploadedImage.data,
                    mimeType: uploadedImage.mimeType,
                },
            },
            { text: prompt }
        ];

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                const base64EncodeString: string = part.inlineData.data;
                const mimeType = part.inlineData.mimeType;
                return `data:${mimeType};base64,${base64EncodeString}`;
            }
        }
        
        throw new Error("No image was returned from the enhancement process.");

    } catch (error) {
        console.error("Error enhancing image with Gemini:", error);
        if (error instanceof Error) {
            return `Error: ${error.message}`;
        }
        return "An unknown error occurred during image enhancement.";
    }
};