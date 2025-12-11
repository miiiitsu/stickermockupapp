import { GoogleGenAI } from "@google/genai";
import { ScenarioType } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({ apiKey });
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const generateStickerScenario = async (
  imageFile: File,
  scenario: ScenarioType,
  customPrompt: string
): Promise<string> => {
  const ai = getClient();
  const base64Data = await fileToBase64(imageFile);

  const prompt = `
    Create a high-quality commercial product shot (1:1 aspect ratio).
    
    Target Object: ${scenario}.
    
    Task: Apply the sticker designs from the provided reference image onto the Target Object.
    
    User Details: ${customPrompt}
    
    Styling Guidelines:
    - Use professional studio lighting.
    - Ensure the stickers are separate elements, not a single rectangle.
    - Make the composition balanced and visually appealing.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              mimeType: imageFile.type || 'image/png',
              data: base64Data
            }
          }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        // Although the user requested 1:1, imageConfig is cleaner.
        // gemini-2.5-flash-image supports aspectRatio config.
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    // Extract the image from the response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data returned from Gemini.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
