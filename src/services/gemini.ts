import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  muscleMassPercentage: number;
  bodyFatPercentage: number;
  muscleDefinition: string;
  fitnessLevel: string;
  recommendations: string[];
  summary: string;
}

export async function analyzeMuscleMass(base64Image: string, mimeType: string): Promise<AnalysisResult> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze this image of a person to estimate their muscle mass and body composition.
    Provide a detailed assessment including:
    1. Estimated Muscle Mass Percentage.
    2. Estimated Body Fat Percentage.
    3. Muscle Definition (e.g., Low, Moderate, High, Elite).
    4. Fitness Level (e.g., Beginner, Intermediate, Advanced, Professional).
    5. Specific recommendations for improvement (nutrition and training).
    6. A brief summary of the physique.
    
    Return the data in JSON format.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          muscleMassPercentage: { type: Type.NUMBER },
          bodyFatPercentage: { type: Type.NUMBER },
          muscleDefinition: { type: Type.STRING },
          fitnessLevel: { type: Type.STRING },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          summary: { type: Type.STRING }
        },
        required: ["muscleMassPercentage", "bodyFatPercentage", "muscleDefinition", "fitnessLevel", "recommendations", "summary"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}") as AnalysisResult;
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    throw new Error("Failed to analyze image. Please try again.");
  }
}
