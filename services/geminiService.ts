import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Edits an image using Gemini's multimodal capabilities.
 * @param base64Image The source image in base64 format (without prefix)
 * @param prompt The instruction for editing
 * @param mimeType The mime type of the image
 */
export const editImageWithGemini = async (
  base64Image: string,
  prompt: string,
  mimeType: string = 'image/png'
): Promise<string> => {
  try {
    // Clean the base64 string if it contains the data URI prefix
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType,
            },
          },
          {
            text: `Edit this image. ${prompt}. Output the result as a high-quality image. Maintain the person's identity strictly. Return only the image.`,
          },
        ],
      },
      // Note: responseMimeType is not supported for this model for outputting images directly via config in this SDK version
      // usually, but 2.5 flash image returns an image part in the response.
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      throw new Error("No content generated");
    }

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data returned from API");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};