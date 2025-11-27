import { GoogleGenAI } from "@google/genai";
import { MODEL_NAME } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a portrait based on an input image and a text prompt.
 * 
 * @param base64Image The source image in base64 format (with or without data URI prefix).
 * @param prompt The prompt describing the desired output style.
 * @returns The generated image as a base64 data URI string.
 */
export const generatePortrait = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    // 1. Clean the base64 string (remove data URL prefix if present)
    const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");
    
    // 2. Detect mime type (simple check, default to jpeg if unknown/png)
    let mimeType = 'image/jpeg';
    if (base64Image.startsWith('data:image/png')) {
      mimeType = 'image/png';
    } else if (base64Image.startsWith('data:image/webp')) {
      mimeType = 'image/webp';
    }

    // 3. Construct the request
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            text: prompt,
          },
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
        ],
      },
      // Nano banana (flash-image) usually doesn't need complex config for this, 
      // but we can ensure aspect ratio is preserved or standard if needed.
      // We will let the model default to 1:1 or follow input implicitly unless specified.
    });

    // 4. Extract the image from the response
    // The response for image generation models typically puts the image in parts[].inlineData
    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          const generatedBase64 = part.inlineData.data;
          // Return as a usable Data URI
          return `data:image/png;base64,${generatedBase64}`;
        }
      }
    }
    
    throw new Error("No image generated in the response.");

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};