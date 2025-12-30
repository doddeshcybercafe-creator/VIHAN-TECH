
import { GoogleGenAI } from "@google/genai";
import { GenerationSettings } from "../types";

export class GeminiService {
  private static ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  static async generateImage(settings: GenerationSettings): Promise<string> {
    const { prompt, style, aspectRatio } = settings;
    
    const fullPrompt = `Generate a ${style} style image based on this prompt: ${prompt}. Ensure high resolution and professional quality.`;
    
    try {
      // Using gemini-2.5-flash-image as the default reliable model for image tasks
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: fullPrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio,
          },
        },
      });

      // Search for the image part in response candidates
      if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64Data = part.inlineData.data;
            return `data:image/png;base64,${base64Data}`;
          }
        }
      }
      
      throw new Error("No image was returned from the model.");
    } catch (error) {
      console.error("Image generation error:", error);
      throw error;
    }
  }
}
