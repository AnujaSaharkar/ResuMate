import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_APIKEY,
});

// Fallback models in priority order
const MODELS = ["gemini-3.6-flash", "gemini-1.5-flash", "gemini-1.5-pro"];

export async function generateAiContent(prompt: string): Promise<string> {
  let lastError: unknown = null;

  for (const model of MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });

      if (response.text) {
        return response.text;
      }
    } catch (err) {
      console.warn(`Gemini model ${model} failed, trying next fallback...`, err);
      lastError = err;
    }
  }

  throw lastError || new Error("Failed to generate content with Gemini AI");
}
